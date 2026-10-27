import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MailService } from '../mail/mail.service.js';
import { isNotifiableStatus } from '../mail/templates/index.js';
import { ApplicationEntity, ApplicationStatus } from './entities/application.entity.js';

const formatMoney = (amountMinor: number, currency: string) =>
  new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(amountMinor / 100);

const formatDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

@Injectable()
export class ApplicationNotificationsService {
  private readonly logger = new Logger(ApplicationNotificationsService.name);
  private readonly frontendUrl: string;

  constructor(
    @InjectRepository(ApplicationEntity)
    private readonly applicationRepository: Repository<ApplicationEntity>,
    private readonly mailService: MailService,
    config: ConfigService,
  ) {
    this.frontendUrl = (config.get<string>('app.frontendUrl') ?? '').replace(/\/+$/, '');
  }

  async paymentReceived(applicationId: number): Promise<void> {
    const application = await this.load(applicationId);
    if (!application) return;

    await this.mailService.sendSafely(
      'application-received',
      application.email,
      {
        fullName: application.fullName,
        reference: application.reference,
        eventName: this.eventName(application),
        packageName: this.packageName(application),
        amount: formatMoney(application.priceMinorAtApply, application.currency),
        paidAt: formatDate(application.paidAt ?? new Date()),
        resultsNotice: application.event?.resultsNotice ?? null,
        eventUrl: this.eventUrl(application),
      },
      { dedupeKey: `application:${applicationId}:payment-received` },
    );
  }

  async statusChanged(
    applicationId: number,
    status: ApplicationStatus,
    statusLogId: number,
    note?: string | null,
  ): Promise<void> {
    if (!isNotifiableStatus(status)) return;
    const application = await this.load(applicationId);
    if (!application) return;

    const dedupeKey =
      status === ApplicationStatus.REFUNDED
        ? `application:${applicationId}:refunded`
        : `application:${applicationId}:status-log:${statusLogId}`;

    await this.mailService.sendSafely(
      'application-status-updated',
      application.email,
      {
        fullName: application.fullName,
        reference: application.reference,
        eventName: this.eventName(application),
        packageName: this.packageName(application),
        status,
        note: note?.trim() || null,
        eventUrl: this.eventUrl(application),
      },
      { dedupeKey },
    );
  }

  private async load(applicationId: number): Promise<ApplicationEntity | null> {
    try {
      const application = await this.applicationRepository.findOne({
        where: { id: applicationId },
        relations: { package: true, event: true },
      });
      if (!application) this.logger.warn(`Application ${applicationId} not found for email`);
      return application;
    } catch (error) {
      this.logger.error(`Could not load application ${applicationId}: ${(error as Error).message}`);
      return null;
    }
  }

  private eventName(application: ApplicationEntity): string {
    return application.event?.name ?? application.eventSlug ?? '';
  }

  private packageName(application: ApplicationEntity): string {
    return application.package?.name ?? application.package?.badge ?? '';
  }

  private eventUrl(application: ApplicationEntity): string {
    const slug = application.event?.slug ?? application.eventSlug ?? '';
    return slug ? `${this.frontendUrl}/events/${slug}` : this.frontendUrl;
  }
}
