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
import { FindOptionsWhere, ILike, Repository } from 'typeorm';
import { StorageService } from '../common/storage/storage.service.js';
import { isUniqueViolation } from '../common/utils/db-errors.js';
import { Paginated, toPaginated, toSkipTake } from '../common/utils/paginate.js';
import { PackagesService } from '../packages/packages.service.js';
import { StripeService } from '../payments/stripe.service.js';
import { toApplicationsCsv } from './applications-csv.js';
import type { CvFile } from './cv-upload.js';
import { CreateApplicationDto } from './dto/create-application.dto.js';
import { QueryApplicationsDto } from './dto/query-applications.dto.js';
import { UpdateApplicationStatusDto } from './dto/update-application-status.dto.js';
import {
  ApplicationEntity,
  ApplicationStatus,
  PaymentStatus,
} from './entities/application.entity.js';

/** Returned to the website after submitting the form; used to confirm the card payment */
export interface ApplicationCheckout {
  reference: string;
  amount: number;
  currency: string;
  clientSecret: string;
}

/** Safe, minimal view for the applicant's success page */
export interface ApplicationPublicStatus {
  reference: string;
  packageName: string;
  amount: number;
  currency: string;
  paymentStatus: PaymentStatus;
  status: ApplicationStatus;
}

const CV_FOLDER = 'cv';
const EXPORT_LIMIT = 10_000;
const REFERENCE_ATTEMPTS = 5;

@Injectable()
export class ApplicationsService {
  private readonly logger = new Logger(ApplicationsService.name);

  constructor(
    @InjectRepository(ApplicationEntity)
    private readonly applicationRepository: Repository<ApplicationEntity>,
    private readonly packagesService: PackagesService,
    private readonly stripeService: StripeService,
    private readonly storage: StorageService,
  ) {}

  /* ================= Applicant ================= */

  /**
   * Saves the application and starts the payment. A retry by the same applicant
   * (same event + email, not yet paid) updates their pending application instead
   * of creating a duplicate.
   */
  async create(
    eventSlug: string,
    dto: CreateApplicationDto,
    cv: CvFile,
  ): Promise<ApplicationCheckout> {
    this.assertDateOfBirthInPast(dto.dateOfBirth);
    const pkg = await this.packagesService.getPurchasable(eventSlug, dto.packageSlug);

    const previous = await this.applicationRepository.find({
      where: { eventSlug, email: dto.email },
      select: { id: true, paymentStatus: true, status: true },
    });
    if (previous.some((a) => a.paymentStatus === PaymentStatus.PAID)) {
      throw new ConflictException(
        'An application with this email has already been submitted for this event.',
      );
    }
    const pendingId = previous.find((a) => a.status === ApplicationStatus.PENDING_PAYMENT)?.id;

    const stored = await this.storage.save(CV_FOLDER, cv.buffer, 'pdf');
    try {
      const application = pendingId
        ? await this.applicationRepository
            .createQueryBuilder('application')
            .addSelect('application.cvKey') // `select: false` column
            .where('application.id = :id', { id: pendingId })
            .getOneOrFail()
        : this.applicationRepository.create({ eventSlug, reference: '' });
      const replacedCvKey = pendingId ? application.cvKey : null;

      const { packageSlug: _slug, privacyAccepted: _privacy, ...fields } = dto;
      Object.assign(application, fields, {
        packageId: pkg.id,
        amount: pkg.price,
        currency: pkg.currency,
        cvKey: stored.key,
        cvOriginalName: cv.originalname.slice(0, 255),
        privacyAcceptedAt: new Date(),
        paymentStatus: PaymentStatus.UNPAID,
      });

      const saved = await this.saveWithUniqueReference(application, eventSlug);

      const intent = await this.stripeService.createOrReusePaymentIntent(
        {
          amount: saved.amount,
          currency: saved.currency,
          receiptEmail: saved.email,
          description: `${pkg.shortName} · ${saved.reference}`,
          metadata: {
            applicationId: String(saved.id),
            reference: saved.reference,
            eventSlug,
            packageSlug: pkg.slug,
          },
        },
        saved.stripePaymentIntentId,
      );

      if (saved.stripePaymentIntentId !== intent.id) {
        await this.applicationRepository.update(saved.id, { stripePaymentIntentId: intent.id });
      }
      if (replacedCvKey) await this.storage.delete(replacedCvKey);

      return {
        reference: saved.reference,
        amount: saved.amount,
        currency: saved.currency,
        clientSecret: intent.client_secret as string,
      };
    } catch (error) {
      // Don't leave orphaned CVs behind when saving or payment setup fails
      await this.storage.delete(stored.key);
      throw error;
    }
  }

  /**
   * Status for the success page. If the webhook hasn't arrived yet (or isn't
   * configured locally), it is reconciled directly with Stripe.
   */
  async getPublicStatus(reference: string, email: string): Promise<ApplicationPublicStatus> {
    let application = await this.applicationRepository.findOne({
      where: { reference: reference.toUpperCase(), email },
      relations: { package: true },
    });
    if (!application) {
      throw new NotFoundException('Application not found');
    }

    if (application.paymentStatus !== PaymentStatus.PAID && application.stripePaymentIntentId) {
      const intent = await this.stripeService.retrievePaymentIntent(
        application.stripePaymentIntentId,
      );
      application = (await this.applyPaymentIntent(intent)) ?? application;
    }

    return {
      reference: application.reference,
      packageName: application.package.shortName,
      amount: application.amount,
      currency: application.currency,
      paymentStatus: application.paymentStatus,
      status: application.status,
    };
  }

  /* ================= Stripe webhook ================= */

  async handleStripeEvent(event: Stripe.Event): Promise<void> {
    switch (event.type) {
      case 'payment_intent.succeeded':
      case 'payment_intent.payment_failed':
        await this.applyPaymentIntent(event.data.object);
        break;
      default:
        // Other events are acknowledged and ignored
        break;
    }
  }

  /**
   * Single place where Stripe's payment result is written to an application.
   * Idempotent: replaying the same webhook or status check changes nothing.
   */
  private async applyPaymentIntent(
    intent: Stripe.PaymentIntent,
  ): Promise<ApplicationEntity | null> {
    const application = await this.applicationRepository.findOne({
      where: { stripePaymentIntentId: intent.id },
      relations: { package: true },
    });
    if (!application) {
      this.logger.warn(`No application found for PaymentIntent ${intent.id}`);
      return null;
    }
    if (application.paymentStatus === PaymentStatus.PAID) return application;

    if (intent.status === 'succeeded') {
      const amountMatches =
        intent.amount_received === application.amount &&
        intent.currency.toUpperCase() === application.currency.toUpperCase();
      if (!amountMatches) {
        this.logger.error(
          `Amount mismatch for ${application.reference}: received ${intent.amount_received} ${intent.currency}`,
        );
        return application;
      }
      application.paymentStatus = PaymentStatus.PAID;
      application.paidAt = new Date();
      if (application.status === ApplicationStatus.PENDING_PAYMENT) {
        application.status = ApplicationStatus.SUBMITTED;
      }
    } else if (intent.status === 'requires_payment_method' && intent.last_payment_error) {
      application.paymentStatus = PaymentStatus.FAILED;
    } else {
      return application;
    }

    try {
      return await this.applicationRepository.save(application);
    } catch (error) {
      // Another application with this email was paid first for the same event
      if (isUniqueViolation(error)) {
        this.logger.error(
          `Duplicate paid application for ${application.email} (${application.reference}); refund manually`,
        );
        return application;
      }
      throw error;
    }
  }

  /* ================= Admin ================= */

  async findAll(query: QueryApplicationsDto): Promise<Paginated<ApplicationEntity>> {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const result = await this.applicationRepository.findAndCount({
      where: this.buildFilters(query),
      relations: { package: true },
      order: { createdAt: 'DESC' },
      ...toSkipTake(page, limit),
    });
    return toPaginated(result, page, limit);
  }

  async findOne(id: number): Promise<ApplicationEntity> {
    const application = await this.applicationRepository.findOne({
      where: { id },
      relations: { package: true },
    });
    if (!application) {
      throw new NotFoundException(`Application with ID ${id} not found`);
    }
    return application;
  }

  async updateStatus(id: number, dto: UpdateApplicationStatusDto): Promise<ApplicationEntity> {
    const application = await this.findOne(id);
    if (application.paymentStatus !== PaymentStatus.PAID) {
      throw new BadRequestException('Only paid applications can be reviewed');
    }
    application.status = dto.status;
    return this.applicationRepository.save(application);
  }

  async getCv(id: number): Promise<{ stream: Readable; fileName: string }> {
    const application = await this.applicationRepository.findOne({
      where: { id },
      select: { id: true, reference: true, cvKey: true },
    });
    if (!application) {
      throw new NotFoundException(`Application with ID ${id} not found`);
    }
    const stream = await this.storage.read(application.cvKey);
    return { stream, fileName: `${application.reference}-CV.pdf` };
  }

  async exportCsv(query: QueryApplicationsDto): Promise<string> {
    const applications = await this.applicationRepository.find({
      where: this.buildFilters(query),
      relations: { package: true },
      order: { createdAt: 'DESC' },
      take: EXPORT_LIMIT,
    });
    return toApplicationsCsv(applications);
  }

  /* ================= Helpers ================= */

  /** `search` matches name OR email OR reference, each combined with the other filters */
  private buildFilters(
    query: QueryApplicationsDto,
  ): FindOptionsWhere<ApplicationEntity> | FindOptionsWhere<ApplicationEntity>[] {
    const base: FindOptionsWhere<ApplicationEntity> = {};
    if (query.event) base.eventSlug = query.event;
    if (query.packageId) base.packageId = query.packageId;
    if (query.status) base.status = query.status;
    if (query.paymentStatus) base.paymentStatus = query.paymentStatus;
    if (query.countryCode) base.countryCode = query.countryCode;

    if (!query.search) return base;
    const term = ILike(`%${query.search.replace(/[%_\\]/g, '\\$&')}%`);
    return [
      { ...base, fullName: term },
      { ...base, email: term },
      { ...base, reference: term },
    ];
  }

  /** Reference = event code + 6 random digits, e.g. wsf-2027 → WSF2027-483920 */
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

  private assertDateOfBirthInPast(dateOfBirth: string): void {
    if (new Date(`${dateOfBirth}T00:00:00Z`).getTime() >= Date.now()) {
      throw new BadRequestException('dateOfBirth must be in the past');
    }
  }
}
