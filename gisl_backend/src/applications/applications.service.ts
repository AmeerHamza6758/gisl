import {
  BadRequestException,
  ConflictException,
  Injectable,
  Logger,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { randomInt } from 'node:crypto';
import type { Readable } from 'node:stream';
import type Stripe from 'stripe';
import {
  Between,
  FindOptionsWhere,
  ILike,
  LessThanOrEqual,
  MoreThanOrEqual,
  Repository,
} from 'typeorm';
import { StorageService } from '../common/storage/storage.service.js';
import { isUniqueViolation } from '../common/utils/db-errors.js';
import { Paginated, toPaginated, toSkipTake } from '../common/utils/paginate.js';
import { EventsService } from '../events/events.service.js';
import { EventStatus } from '../events/entities/event.entity.js';
import { PackagesService } from '../packages/packages.service.js';
import { StripeService } from '../payments/stripe.service.js';
import { UserEntity } from '../auth/entities/user.entity.js';
import { toApplicationsCsv } from './applications-csv.js';
import { ApplicationNotificationsService } from './application-notifications.service.js';
import {
  contentTypeForKey,
  type ApplicationFileField,
  type ValidatedDocument,
} from './application-files.js';
import { CreateApplicationDto } from './dto/create-application.dto.js';
import { QueryApplicationsDto } from './dto/query-applications.dto.js';
import { UpdateApplicationStatusDto } from './dto/update-application-status.dto.js';
import { ApplicantEntity } from './entities/applicant.entity.js';
import {
  ApplicationEntity,
  ApplicationStatus,
  asksForContribution,
  ContributionArea,
} from './entities/application.entity.js';
import {
  ApplicationStatusLogEntity,
  StatusLogActorType,
} from './entities/application-status-log.entity.js';
import {
  PaymentEntity,
  PaymentStatus,
} from '../payments/entities/payment.entity.js';
import {
  RefundEntity,
  RefundRequestedByType,
  RefundStatus,
} from '../payments/entities/refund.entity.js';
import { StripeWebhookEventEntity } from '../payments/entities/stripe-webhook-event.entity.js';

export interface ApplicationCheckout {
  reference: string;
  amount: number;
  currency: string;
  checkoutUrl?: string | null;
  sessionId?: string | null;
  clientSecret?: string | null;
}

export interface ApplicationPublicStatus {
  reference: string;
  eventSlug: string;
  packageName: string;
  amount: number;
  currency: string;
  paymentStatus: PaymentStatus;
  status: ApplicationStatus;
}

const DOCUMENT_FOLDERS: Record<ApplicationFileField, string> = {
  cv: 'cv',
  profilePhoto: 'profile-photos',
  passport: 'passports',
};

export type ApplicationDocument = 'cv' | 'photo' | 'passport';
const DOCUMENT_COLUMNS = {
  cv: { column: 'resumeLink', label: 'Resume' },
  photo: { column: 'profilePhotoKey', label: 'Profile-Photo' },
  passport: { column: 'passportKey', label: 'Passport' },
} as const;
const EXPORT_LIMIT = 10_000;
const REFERENCE_ATTEMPTS = 5;

@Injectable()
export class ApplicationsService {
  private readonly logger = new Logger(ApplicationsService.name);

  constructor(
    @InjectRepository(ApplicationEntity)
    private readonly applicationRepository: Repository<ApplicationEntity>,
    @InjectRepository(ApplicantEntity)
    private readonly applicantRepository: Repository<ApplicantEntity>,
    @InjectRepository(ApplicationStatusLogEntity)
    private readonly statusLogRepository: Repository<ApplicationStatusLogEntity>,
    @InjectRepository(PaymentEntity)
    private readonly paymentRepository: Repository<PaymentEntity>,
    @InjectRepository(RefundEntity)
    private readonly refundRepository: Repository<RefundEntity>,
    @InjectRepository(StripeWebhookEventEntity)
    private readonly webhookEventRepository: Repository<StripeWebhookEventEntity>,
    private readonly packagesService: PackagesService,
    private readonly eventsService: EventsService,
    private readonly stripeService: StripeService,
    private readonly storage: StorageService,
    private readonly notifications: ApplicationNotificationsService,
  ) { }

  async create(
    eventSlug: string,
    dto: CreateApplicationDto,
    files: Record<ApplicationFileField, ValidatedDocument>,
  ): Promise<ApplicationCheckout> {
    this.assertDateOfBirthInPast(dto.dateOfBirth);

    const event = await this.eventsService.findPublicBySlug(eventSlug);
    if (event.status !== EventStatus.PUBLISHED) {
      throw new BadRequestException('Applications for this event are closed');
    }
    if (event.applicationDeadline && new Date(event.applicationDeadline).getTime() < Date.now()) {
      throw new BadRequestException('Applications for this event are closed');
    }
    const pkg = await this.packagesService.getPurchasable(eventSlug, dto.packageSlug);
    const answers = this.resolveAnswers(dto, pkg.requiresQuestions);
    const contribution = this.resolveContribution(dto, asksForContribution(pkg));
    const normalizedEmail = dto.email.toLowerCase().trim();

    // 1. Check existing applications for this event + email
    const previous = await this.applicationRepository.find({
      where: { eventId: event.id, email: normalizedEmail },
      select: { id: true, paymentStatus: true, status: true },
    });
    const alreadyPaid = previous.some(
      (a) =>
        a.paymentStatus === PaymentStatus.SUCCEEDED ||
        a.status === ApplicationStatus.SUBMITTED ||
        a.status === ApplicationStatus.APPROVED ||
        a.status === ApplicationStatus.UNDER_REVIEW,
    );
    if (alreadyPaid) {
      throw new ConflictException(
        'An application with this email has already been submitted and paid for this event.',
      );
    }

    const pendingId = previous.find(
      (a) => a.status === ApplicationStatus.PENDING_PAYMENT,
    )?.id;

    const firstName = dto.firstName.trim();
    const lastName = dto.lastName.trim();
    const fullName = `${firstName} ${lastName}`.trim();

    const fullPhone = dto.phoneNumber.startsWith('+')
      ? dto.phoneNumber.trim()
      : dto.phoneCode
        ? `${dto.phoneCode} ${dto.phoneNumber}`.trim()
        : dto.phoneNumber.trim();

    let applicant = await this.applicantRepository.findOne({
      where: { email: normalizedEmail },
    });
    if (!applicant) {
      applicant = await this.applicantRepository.save(
        this.applicantRepository.create({
          email: normalizedEmail,
          fullName,
          phoneNumber: fullPhone,
        }),
      );
    }

    const storedKeys = await this.storeDocuments(files);
    let documentsLinked = false;

    try {
      const application = pendingId
        ? await this.applicationRepository.findOneOrFail({ where: { id: pendingId } })
        : this.applicationRepository.create({
          eventId: event.id,
          applicantId: applicant.id,
          reference: '',
        });

      const replacedKeys = [
        application.resumeLink,
        application.profilePhotoKey,
        application.passportKey,
      ].filter((key): key is string => Boolean(key) && !/^https?:\/\//.test(key as string));

      Object.assign(application, {
        applicantId: applicant.id,
        eventId: event.id,
        packageId: pkg.id,
        firstName,
        lastName,
        fullName,
        email: normalizedEmail,
        phoneNumber: fullPhone,
        dateOfBirth: dto.dateOfBirth,
        gender: dto.gender,
        nationalityCode: dto.nationalityCode,
        countryCode: dto.countryCode,
        resumeLink: storedKeys.cv,
        profilePhotoKey: storedKeys.profilePhoto,
        passportKey: storedKeys.passport,
        ...answers,
        ...contribution,
        consents: dto.consents === true,
        priceMinorAtApply: pkg.price,
        currency: pkg.currency,
        status: ApplicationStatus.PENDING_PAYMENT,
        paymentStatus: PaymentStatus.PENDING,
      });

      const saved = await this.saveWithUniqueReference(application, event.slug);
      documentsLinked = true;
      await Promise.all(replacedKeys.map((key) => this.storage.delete(key)));

      await this.statusLogRepository.save(
        this.statusLogRepository.create({
          applicationId: saved.id,
          fromStatus: null,
          toStatus: ApplicationStatus.PENDING_PAYMENT,
          actorType: StatusLogActorType.APPLICANT,
          note: 'Application submitted, awaiting payment',
        }),
      );

      let checkoutUrl: string | null = null;
      let sessionId: string | null = null;
      let clientSecret: string | null = null;

      try {
        const session = await this.stripeService.createCheckoutSession({
          amount: saved.priceMinorAtApply,
          currency: saved.currency,
          email: saved.email,
          name: saved.fullName,
          reference: saved.reference,
          eventSlug,
          packageSlug: pkg.slug,
          packageName: pkg.badge,
          metadata: {
            applicationId: String(saved.id),
            reference: saved.reference,
            eventSlug,
            packageSlug: pkg.slug,
          },
        });
        checkoutUrl = session.url;
        sessionId = session.id;
        saved.stripeSessionId = session.id;

        // Create Payment entity record
        await this.paymentRepository.save(
          this.paymentRepository.create({
            applicationId: saved.id,
            stripeSessionId: session.id,
            amountMinor: saved.priceMinorAtApply,
            currency: saved.currency,
            status: PaymentStatus.PENDING,
          }),
        );
      } catch (err: any) {
        this.logger.warn(`Stripe session creation error (check keys): ${err?.message}`);
      }

      try {
        const intent = await this.stripeService.createOrReusePaymentIntent(
          {
            amount: saved.priceMinorAtApply,
            currency: saved.currency,
            receiptEmail: saved.email,
            description: `${pkg.badge} · ${saved.reference}`,
            metadata: {
              applicationId: String(saved.id),
              reference: saved.reference,
              eventSlug,
              packageSlug: pkg.slug,
            },
          },
          saved.stripePaymentIntentId,
        );
        clientSecret = intent.client_secret;
        saved.stripePaymentIntentId = intent.id;
      } catch (err: any) {
        this.logger.warn(`Stripe payment intent creation error: ${err?.message}`);
      }

      await this.applicationRepository.save(saved);

      return {
        reference: saved.reference,
        amount: saved.priceMinorAtApply,
        currency: saved.currency,
        checkoutUrl,
        sessionId,
        clientSecret,
      };
    } catch (error) {
      if (!documentsLinked) {
        await Promise.all(Object.values(storedKeys).map((key) => this.storage.delete(key)));
      }
      throw error;
    }
  }

  async getPublicStatus(reference: string, email: string): Promise<ApplicationPublicStatus> {
    const application = await this.applicationRepository.findOne({
      where: { reference: reference.toUpperCase(), email: email.toLowerCase().trim() },
      relations: { package: true, event: true },
    });
    if (!application) {
      throw new NotFoundException('Application not found');
    }

    return {
      reference: application.reference,
      eventSlug: application.event?.slug ?? application.eventSlug,
      packageName: application.package?.badge ?? '',
      amount: application.priceMinorAtApply,
      currency: application.currency,
      paymentStatus: application.paymentStatus,
      status: application.status,
    };
  }

  async getPublicStatusBySession(
    sessionId: string,
  ): Promise<ApplicationPublicStatus & { email: string; fullName: string }> {
    let application = await this.applicationRepository.findOne({
      where: { stripeSessionId: sessionId },
      relations: { package: true, event: true },
    });
    if (!application) {
      throw new NotFoundException('Application not found');
    }

    if (application.paymentStatus !== PaymentStatus.SUCCEEDED) {
      try {
        const stripeSession = await this.stripeService.retrieveCheckoutSession(sessionId);
        if (stripeSession && (stripeSession.payment_status === 'paid' || stripeSession.status === 'complete')) {
          this.logger.log(
            `Auto-reconciling paid Stripe Checkout session ${sessionId} for application ${application.reference}`,
          );
          await this.handleCheckoutSessionCompleted(stripeSession);
          const updated = await this.applicationRepository.findOne({
            where: { id: application.id },
            relations: { package: true, event: true },
          });
          if (updated) application = updated;
        }
      } catch (err: any) {
        this.logger.warn(`Stripe session auto-reconcile check failed for ${sessionId}: ${err?.message}`);
      }
    }

    return {
      reference: application.reference,
      eventSlug: application.event?.slug ?? application.eventSlug,
      packageName: application.package?.badge ?? '',
      amount: application.priceMinorAtApply,
      currency: application.currency,
      paymentStatus: application.paymentStatus,
      status: application.status,
      email: application.email,
      fullName: application.fullName,
    };
  }

  /* ================= Stripe Webhook Handler ================= */

  async handleStripeEvent(event: Stripe.Event): Promise<void> {
    const existing = await this.webhookEventRepository.findOne({
      where: { stripeEventId: event.id },
    });
    if (existing) {
      this.logger.log(`Stripe event ${event.id} already processed`);
      return;
    }

    switch (event.type) {
      case 'checkout.session.completed':
        await this.handleCheckoutSessionCompleted(event.data.object as Stripe.Checkout.Session);
        break;

      case 'payment_intent.succeeded':
        await this.handlePaymentIntentSucceeded(event.data.object as Stripe.PaymentIntent);
        break;

      case 'payment_intent.payment_failed':
        await this.handlePaymentIntentFailed(event.data.object as Stripe.PaymentIntent);
        break;

      case 'charge.refunded':
        await this.handleChargeRefunded(event.data.object as Stripe.Charge);
        break;

      default:
        break;
    }

    await this.webhookEventRepository.save(
      this.webhookEventRepository.create({
        stripeEventId: event.id,
        type: event.type,
        status: 'processed',
        payload: event.data.object,
      }),
    );
  }

  async handleCheckoutSessionCompleted(session: Stripe.Checkout.Session): Promise<void> {
    const applicationId = session.metadata?.applicationId;
    const application = await this.applicationRepository.findOne({
      where: applicationId
        ? { id: parseInt(applicationId, 10) }
        : { stripeSessionId: session.id },
      relations: { applicant: true },
    });

    if (!application) {
      this.logger.warn(`No application found for Stripe Session ${session.id}`);
      return;
    }

    if (
      application.paymentStatus === PaymentStatus.REFUNDED ||
      application.status === ApplicationStatus.REFUNDED
    ) {
      this.logger.log(`Application ${application.id} is already refunded, skipping checkout completed`);
      return;
    }

    if (application.paymentStatus === PaymentStatus.SUCCEEDED) {
      await this.notifications.paymentReceived(application.id);
      return;
    }

    const previousStatus = application.status;
    const paymentIntentId =
      typeof session.payment_intent === 'string'
        ? session.payment_intent
        : session.payment_intent?.id ?? null;

    let payment = await this.paymentRepository.findOne({
      where: { stripeSessionId: session.id },
    });
    if (!payment) {
      payment = this.paymentRepository.create({
        applicationId: application.id,
        stripeSessionId: session.id,
        amountMinor: session.amount_total ?? application.priceMinorAtApply,
        currency: session.currency?.toUpperCase() ?? application.currency,
      });
    }
    payment.status = PaymentStatus.SUCCEEDED;
    payment.stripePaymentIntentId = paymentIntentId;
    await this.paymentRepository.save(payment);

    if (session.customer && application.applicantId) {
      await this.applicantRepository.update(application.applicantId, {
        stripeCustomerId: String(session.customer),
      });
    }

    application.paymentStatus = PaymentStatus.SUCCEEDED;
    application.status = ApplicationStatus.SUBMITTED;
    application.paidAt = new Date();
    if (paymentIntentId) application.stripePaymentIntentId = paymentIntentId;
    await this.applicationRepository.save(application);

    await this.statusLogRepository.save(
      this.statusLogRepository.create({
        applicationId: application.id,
        fromStatus: previousStatus,
        toStatus: ApplicationStatus.SUBMITTED,
        actorType: StatusLogActorType.STRIPE,
        note: `Payment succeeded via Checkout Session (${session.id})`,
      }),
    );

    await this.notifications.paymentReceived(application.id);
  }

  private async handlePaymentIntentSucceeded(intent: Stripe.PaymentIntent): Promise<void> {
    const applicationId = intent.metadata?.applicationId;
    let application = applicationId
      ? await this.applicationRepository.findOne({
        where: { id: parseInt(applicationId, 10) },
      })
      : null;

    if (!application) {
      application = await this.applicationRepository.findOne({
        where: { stripePaymentIntentId: intent.id },
      });
    }

    if (!application) {
      this.logger.warn(`No application found for PaymentIntent ${intent.id}`);
      return;
    }

    if (
      application.paymentStatus === PaymentStatus.REFUNDED ||
      application.status === ApplicationStatus.REFUNDED
    ) {
      return;
    }

    if (application.paymentStatus === PaymentStatus.SUCCEEDED) {
      await this.notifications.paymentReceived(application.id);
      return;
    }

    const previousStatus = application.status;
    application.paymentStatus = PaymentStatus.SUCCEEDED;
    application.status = ApplicationStatus.SUBMITTED;
    application.paidAt = new Date();
    application.stripePaymentIntentId = intent.id;
    await this.applicationRepository.save(application);

    let payment = await this.paymentRepository.findOne({
      where: { stripePaymentIntentId: intent.id },
    });
    if (!payment) {
      payment = this.paymentRepository.create({
        applicationId: application.id,
        stripePaymentIntentId: intent.id,
        amountMinor: intent.amount_received,
        currency: intent.currency.toUpperCase(),
      });
    }
    payment.status = PaymentStatus.SUCCEEDED;
    await this.paymentRepository.save(payment);

    await this.statusLogRepository.save(
      this.statusLogRepository.create({
        applicationId: application.id,
        fromStatus: previousStatus,
        toStatus: ApplicationStatus.SUBMITTED,
        actorType: StatusLogActorType.STRIPE,
        note: `Payment succeeded via PaymentIntent (${intent.id})`,
      }),
    );

    await this.notifications.paymentReceived(application.id);
  }

  private async handlePaymentIntentFailed(intent: Stripe.PaymentIntent): Promise<void> {
    const application = await this.applicationRepository.findOne({
      where: { stripePaymentIntentId: intent.id },
    });
    if (!application || application.paymentStatus === PaymentStatus.SUCCEEDED) return;

    application.paymentStatus = PaymentStatus.FAILED;
    await this.applicationRepository.save(application);

    const payment = await this.paymentRepository.findOne({
      where: { stripePaymentIntentId: intent.id },
    });
    if (payment) {
      payment.status = PaymentStatus.FAILED;
      payment.errorMessage = intent.last_payment_error?.message ?? 'Payment failed';
      await this.paymentRepository.save(payment);
    }
  }

  private async handleChargeRefunded(charge: Stripe.Charge): Promise<void> {
    const paymentIntentId =
      typeof charge.payment_intent === 'string'
        ? charge.payment_intent
        : charge.payment_intent?.id ?? null;

    if (!paymentIntentId) return;

    let payment = await this.paymentRepository.findOne({
      where: { stripePaymentIntentId: paymentIntentId },
    });

    let application = await this.applicationRepository.findOne({
      where: { stripePaymentIntentId: paymentIntentId },
    });

    if (!application && payment?.applicationId) {
      application = await this.applicationRepository.findOne({
        where: { id: payment.applicationId },
      });
    }

    if (!application) return;

    if (!payment) {
      payment = await this.paymentRepository.findOne({
        where: { applicationId: application.id },
        order: { createdAt: 'DESC' },
      });
    }

    if (payment && payment.status !== PaymentStatus.REFUNDED) {
      payment.status = PaymentStatus.REFUNDED;
      await this.paymentRepository.save(payment);
    }

    if (payment) {
      const existingRefund = await this.refundRepository.findOne({
        where: { paymentId: payment.id },
      });
      if (!existingRefund) {
        await this.refundRepository.save(
          this.refundRepository.create({
            paymentId: payment.id,
            amountMinor: charge.amount_refunded || payment.amountMinor,
            reason: 'Refunded via Stripe',
            status: RefundStatus.COMPLETED,
            requestedByType: RefundRequestedByType.ADMIN,
            stripeRefundId: charge.refunds?.data?.[0]?.id ?? null,
            processedAt: new Date(),
          }),
        );
      }
    }

    if (application.paymentStatus === PaymentStatus.REFUNDED && application.status === ApplicationStatus.REFUNDED) {
      return;
    }

    const previousStatus = application.status;
    application.paymentStatus = PaymentStatus.REFUNDED;
    application.status = ApplicationStatus.REFUNDED;
    await this.applicationRepository.save(application);
    await this.applicationRepository.update(application.id, {
      status: ApplicationStatus.REFUNDED,
      paymentStatus: PaymentStatus.REFUNDED,
    });

    const log = await this.statusLogRepository.save(
      this.statusLogRepository.create({
        applicationId: application.id,
        fromStatus: previousStatus,
        toStatus: ApplicationStatus.REFUNDED,
        actorType: StatusLogActorType.STRIPE,
        note: `Charge refunded via Stripe (${charge.id})`,
      }),
    );

    await this.notifications.statusChanged(application.id, ApplicationStatus.REFUNDED, log.id);
  }

  /* ================= Admin Review & Audit ================= */

  async findAll(query: QueryApplicationsDto): Promise<Paginated<ApplicationEntity>> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const result = await this.applicationRepository.findAndCount({
      where: this.buildFilters(query),
      relations: { package: true, applicant: true, event: true },
      order: { createdAt: 'DESC' },
      ...toSkipTake(page, limit),
    });

    for (const app of result[0]) {
      const hasCompletedRefund = await this.refundRepository.findOne({
        where: { payment: { applicationId: app.id }, status: RefundStatus.COMPLETED },
        relations: { payment: true },
      });

      if (hasCompletedRefund || app.paymentStatus === PaymentStatus.REFUNDED || app.status === ApplicationStatus.REFUNDED) {
        if (app.paymentStatus !== PaymentStatus.REFUNDED || app.status !== ApplicationStatus.REFUNDED) {
          app.paymentStatus = PaymentStatus.REFUNDED;
          app.status = ApplicationStatus.REFUNDED;
          await this.applicationRepository.update(app.id, {
            paymentStatus: PaymentStatus.REFUNDED,
            status: ApplicationStatus.REFUNDED,
          });
        }
        continue;
      }

      if (
        app.paymentStatus === PaymentStatus.PENDING &&
        app.status === ApplicationStatus.PENDING_PAYMENT &&
        app.stripeSessionId
      ) {
        try {
          const stripeSession = await this.stripeService.retrieveCheckoutSession(app.stripeSessionId);
          if (stripeSession && (stripeSession.payment_status === 'paid' || stripeSession.status === 'complete')) {
            await this.handleCheckoutSessionCompleted(stripeSession);
            app.paymentStatus = PaymentStatus.SUCCEEDED;
            app.status = ApplicationStatus.SUBMITTED;
            app.paidAt = new Date();
          }
        } catch {
        }
      }
    }

    return toPaginated(result, page, limit);
  }

  async findOne(id: number): Promise<ApplicationEntity> {
    let application = await this.applicationRepository.findOne({
      where: { id },
      relations: {
        package: true,
        applicant: true,
        event: true,
        statusLogs: { actorAdmin: true },
        payments: { refunds: true },
      },
      order: {
        statusLogs: { createdAt: 'DESC' },
        payments: { createdAt: 'DESC' },
      },
    });
    if (!application) {
      throw new NotFoundException(`Application with ID ${id} not found`);
    }

    const hasRefund = await this.refundRepository.findOne({
      where: { payment: { applicationId: id }, status: RefundStatus.COMPLETED },
      relations: { payment: true },
    });

    if (hasRefund || application.paymentStatus === PaymentStatus.REFUNDED || application.status === ApplicationStatus.REFUNDED) {
      if (application.paymentStatus !== PaymentStatus.REFUNDED || application.status !== ApplicationStatus.REFUNDED) {
        application.paymentStatus = PaymentStatus.REFUNDED;
        application.status = ApplicationStatus.REFUNDED;
        await this.applicationRepository.update(id, {
          paymentStatus: PaymentStatus.REFUNDED,
          status: ApplicationStatus.REFUNDED,
        });
      }
      return application;
    }

    if (
      application.paymentStatus === PaymentStatus.PENDING &&
      application.status === ApplicationStatus.PENDING_PAYMENT &&
      application.stripeSessionId
    ) {
      try {
        const stripeSession = await this.stripeService.retrieveCheckoutSession(application.stripeSessionId);
        if (stripeSession && (stripeSession.payment_status === 'paid' || stripeSession.status === 'complete')) {
          this.logger.log(`Auto-syncing paid Stripe session for application ${application.reference}`);
          await this.handleCheckoutSessionCompleted(stripeSession);
          const refreshed = await this.applicationRepository.findOne({
            where: { id },
            relations: {
              package: true,
              applicant: true,
              event: true,
              statusLogs: { actorAdmin: true },
              payments: { refunds: true },
            },
            order: {
              statusLogs: { createdAt: 'DESC' },
              payments: { createdAt: 'DESC' },
            },
          });
          if (refreshed) application = refreshed;
        }
      } catch (err: any) {
        this.logger.warn(`Could not sync Stripe status for application ${id}: ${err?.message}`);
      }
    }

    return application;
  }

  async syncStripeStatus(id: number): Promise<ApplicationEntity> {
    const application = await this.applicationRepository.findOne({
      where: { id },
      relations: { payments: { refunds: true } },
    });
    if (!application) {
      throw new NotFoundException(`Application with ID ${id} not found`);
    }

    const hasRefund = application.payments?.some((p) =>
      p.refunds?.some((r) => r.status === RefundStatus.COMPLETED),
    );
    if (hasRefund || application.paymentStatus === PaymentStatus.REFUNDED || application.status === ApplicationStatus.REFUNDED) {
      application.paymentStatus = PaymentStatus.REFUNDED;
      application.status = ApplicationStatus.REFUNDED;
      await this.applicationRepository.update(id, {
        paymentStatus: PaymentStatus.REFUNDED,
        status: ApplicationStatus.REFUNDED,
      });
      return this.findOne(id);
    }

    if (application.stripeSessionId) {
      const session = await this.stripeService.retrieveCheckoutSession(application.stripeSessionId);
      const paymentIntent =
        typeof session.payment_intent === 'object' && session.payment_intent !== null
          ? (session.payment_intent as Stripe.PaymentIntent)
          : null;

      if (paymentIntent && (((paymentIntent as any).amount_refunded ?? 0) > 0 || paymentIntent.status === 'canceled')) {
        application.paymentStatus = PaymentStatus.REFUNDED;
        application.status = ApplicationStatus.REFUNDED;
        await this.applicationRepository.update(id, {
          paymentStatus: PaymentStatus.REFUNDED,
          status: ApplicationStatus.REFUNDED,
        });

        const payment = await this.paymentRepository.findOne({
          where: { applicationId: id },
          order: { createdAt: 'DESC' },
        });
        if (payment && payment.status !== PaymentStatus.REFUNDED) {
          payment.status = PaymentStatus.REFUNDED;
          await this.paymentRepository.save(payment);
        }

        return this.findOne(id);
      }

      if (session.payment_status === 'paid' || session.status === 'complete') {
        await this.handleCheckoutSessionCompleted(session);
      }
    }

    return this.findOne(id);
  }

  async updateStatus(
    id: number,
    dto: UpdateApplicationStatusDto,
    admin?: UserEntity,
  ): Promise<ApplicationEntity> {
    const application = await this.findOne(id);

    const canReview =
      application.paymentStatus === PaymentStatus.SUCCEEDED ||
      application.status === ApplicationStatus.SUBMITTED ||
      application.status === ApplicationStatus.UNDER_REVIEW ||
      application.status === ApplicationStatus.APPROVED ||
      application.status === ApplicationStatus.REJECTED;
    if (!canReview) {
      throw new BadRequestException('Only paid applications can be reviewed');
    }

    const fromStatus = application.status;
    application.status = dto.status;
    const updated = await this.applicationRepository.save(application);

    const log = await this.statusLogRepository.save(
      this.statusLogRepository.create({
        applicationId: id,
        fromStatus,
        toStatus: dto.status,
        actorType: StatusLogActorType.ADMIN,
        actorAdminId: admin?.id ?? null,
        note: dto.note ?? `Status updated to ${dto.status} by admin`,
      }),
    );

    if (fromStatus !== dto.status) {
      await this.notifications.statusChanged(id, dto.status, log.id, dto.note);
    }

    return updated;
  }

  /* ================= Refunds ================= */

  async refundApplication(
    id: number,
    reason: string,
    admin?: UserEntity,
  ): Promise<RefundEntity> {
    const application = await this.findOne(id);
    const payment = await this.paymentRepository.findOne({
      where: { applicationId: id, status: PaymentStatus.SUCCEEDED },
      order: { createdAt: 'DESC' },
    });

    if (!payment || !payment.stripePaymentIntentId) {
      throw new BadRequestException('No successful Stripe payment found to refund');
    }
    if (payment.status === PaymentStatus.REFUNDED) {
      throw new BadRequestException('This payment has already been refunded');
    }

    const stripeRefund = await this.stripeService.createRefund(
      payment.stripePaymentIntentId,
      payment.amountMinor,
      'requested_by_customer',
    );

    const refund = await this.refundRepository.save(
      this.refundRepository.create({
        paymentId: payment.id,
        amountMinor: payment.amountMinor,
        reason,
        status: RefundStatus.COMPLETED,
        requestedByType: RefundRequestedByType.ADMIN,
        requestedByAdminId: admin?.id ?? null,
        approvedById: admin?.id ?? null,
        stripeRefundId: stripeRefund.id,
        processedAt: new Date(),
      }),
    );

    payment.status = PaymentStatus.REFUNDED;
    await this.paymentRepository.save(payment);

    const fromStatus = application.status;
    application.status = ApplicationStatus.REFUNDED;
    application.paymentStatus = PaymentStatus.REFUNDED;
    await this.applicationRepository.save(application);
    await this.applicationRepository.update(id, {
      status: ApplicationStatus.REFUNDED,
      paymentStatus: PaymentStatus.REFUNDED,
    });

    const log = await this.statusLogRepository.save(
      this.statusLogRepository.create({
        applicationId: id,
        fromStatus,
        toStatus: ApplicationStatus.REFUNDED,
        actorType: StatusLogActorType.ADMIN,
        actorAdminId: admin?.id ?? null,
        note: `Refund processed: ${reason} (Stripe Refund ID: ${stripeRefund.id})`,
      }),
    );

    await this.notifications.statusChanged(id, ApplicationStatus.REFUNDED, log.id);

    return refund;
  }

  async getDocument(
    id: number,
    document: ApplicationDocument,
  ): Promise<{ stream?: Readable; length?: number; contentType: string; fileName: string; url?: string }> {
    const { column, label } = DOCUMENT_COLUMNS[document];
    const application = await this.applicationRepository.findOne({
      where: { id },
      select: { id: true, reference: true, [column]: true },
    });
    const key = application?.[column];
    if (!application || !key) {
      throw new NotFoundException(`${label.replace('-', ' ')} not found for application ${id}`);
    }

    if (/^https?:\/\//.test(key)) {
      return { url: key, contentType: 'application/pdf', fileName: `${application.reference}-${label}.pdf` };
    }

    const contentType = contentTypeForKey(key);
    const extension = key.split('.').pop() ?? 'bin';
    const file = await this.storage.read(key);
    return {
      stream: file.stream,
      length: file.contentLength,
      contentType,
      fileName: `${application.reference}-${label}.${extension}`,
    };
  }

  async exportCsv(query: QueryApplicationsDto): Promise<string> {
    const applications = await this.applicationRepository.find({
      where: this.buildFilters(query),
      relations: { package: true, event: true },
      order: { createdAt: 'DESC' },
      take: EXPORT_LIMIT,
    });
    return toApplicationsCsv(applications);
  }

  /* ================= Private Helpers ================= */

  private buildFilters(
    query: QueryApplicationsDto,
  ): FindOptionsWhere<ApplicationEntity> | FindOptionsWhere<ApplicationEntity>[] {
    const base: FindOptionsWhere<ApplicationEntity> = {};
    if (query.event) {
      if (/^\d+$/.test(query.event)) {
        base.eventId = Number(query.event);
      } else {
        base.event = { slug: query.event } as any;
      }
    }
    if (query.packageId) base.packageId = query.packageId;
    if (query.status) base.status = query.status;
    if (query.paymentStatus) base.paymentStatus = query.paymentStatus;
    if (query.countryCode) base.countryCode = query.countryCode;

    if (query.startDate && query.endDate) {
      const start = new Date(query.startDate);
      const end = new Date(query.endDate);
      end.setHours(23, 59, 59, 999);
      base.createdAt = Between(start, end);
    } else if (query.startDate) {
      const start = new Date(query.startDate);
      base.createdAt = MoreThanOrEqual(start);
    } else if (query.endDate) {
      const end = new Date(query.endDate);
      end.setHours(23, 59, 59, 999);
      base.createdAt = LessThanOrEqual(end);
    }

    if (!query.search) return base;
    const term = ILike(`%${query.search.replace(/[%_\\]/g, '\\$&')}%`);
    return [
      { ...base, fullName: term },
      { ...base, email: term },
      { ...base, reference: term },
    ];
  }

  private async saveWithUniqueReference(
    application: ApplicationEntity,
    eventSlug: string,
  ): Promise<ApplicationEntity> {
    if (application.reference) {
      return this.applicationRepository.save(application);
    }
    const prefix = eventSlug.replace(/[^a-z0-9]/gi, '').toUpperCase().slice(0, 16);
    for (let attempt = 1; attempt <= REFERENCE_ATTEMPTS; attempt++) {
      application.reference = `${prefix}-${randomInt(100000, 1000000)}`;
      try {
        return await this.applicationRepository.save(application);
      } catch (error) {
        if (!isUniqueViolation(error) || attempt === REFERENCE_ATTEMPTS) throw error;
      }
    }
    throw new ConflictException('Could not generate an application reference');
  }

  private async storeDocuments(
    files: Record<ApplicationFileField, ValidatedDocument>,
  ): Promise<Record<ApplicationFileField, string>> {
    const fields = Object.keys(files) as ApplicationFileField[];
    const results = await Promise.allSettled(
      fields.map((field) =>
        this.storage.save(files[field].buffer, {
          folder: DOCUMENT_FOLDERS[field],
          extension: files[field].extension,
          contentType: files[field].contentType,
          visibility: 'private',
        }),
      ),
    );

    const failed = results.find((r) => r.status === 'rejected');
    if (failed) {
      await Promise.all(
        results.map((r) => (r.status === 'fulfilled' ? this.storage.delete(r.value.key) : undefined)),
      );
      throw (failed as PromiseRejectedResult).reason;
    }

    return Object.fromEntries(
      fields.map((field, i) => [field, (results[i] as PromiseFulfilledResult<{ key: string }>).value.key]),
    ) as Record<ApplicationFileField, string>;
  }

  private resolveAnswers(
    dto: CreateApplicationDto,
    requiresQuestions: boolean,
  ): Pick<ApplicationEntity, 'professionalIntro' | 'contributionPlan' | 'forumModule'> {
    if (!requiresQuestions) {
      return { professionalIntro: null, contributionPlan: null, forumModule: null };
    }
    const missing = [
      !dto.professionalIntro && 'professional introduction',
      !dto.contributionPlan && 'forum contribution',
      !dto.forumModule && 'forum module',
    ].filter(Boolean);
    if (missing.length) {
      throw new BadRequestException(`Please answer: ${missing.join(', ')}`);
    }
    return {
      professionalIntro: dto.professionalIntro!.trim(),
      contributionPlan: dto.contributionPlan!.trim(),
      forumModule: dto.forumModule!,
    };
  }

  private resolveContribution(
    dto: CreateApplicationDto,
    asksContribution: boolean,
  ): Pick<ApplicationEntity, 'contributionAreas' | 'contributionOther'> {
    if (!asksContribution) {
      return { contributionAreas: null, contributionOther: null };
    }
    const areas = dto.contributionAreas ?? [];
    if (areas.length === 0) {
      throw new BadRequestException('Please select at least one way you would like to contribute');
    }
    const other = dto.contributionOther?.trim() || null;
    if (areas.includes(ContributionArea.OTHER) && !other) {
      throw new BadRequestException('Please specify your other contribution');
    }
    return {
      contributionAreas: areas,
      contributionOther: areas.includes(ContributionArea.OTHER) ? other : null,
    };
  }

  private assertDateOfBirthInPast(dateOfBirth: string): void {
    if (new Date(`${dateOfBirth}T00:00:00Z`).getTime() >= Date.now()) {
      throw new BadRequestException('dateOfBirth must be in the past');
    }
  }
}
