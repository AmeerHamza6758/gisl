import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StorageModule } from '../common/storage/storage.module.js';
import { PackagesModule } from '../packages/packages.module.js';
import { PaymentsModule } from '../payments/payments.module.js';
import { EventsModule } from '../events/events.module.js';
import { AdminApplicationsController } from './admin-applications.controller.js';
import { ApplicationsController } from './applications.controller.js';
import { ApplicationsService } from './applications.service.js';
import { ApplicationNotificationsService } from './application-notifications.service.js';
import { ApplicationEntity } from './entities/application.entity.js';
import { ApplicantEntity } from './entities/applicant.entity.js';
import { ApplicationStatusLogEntity } from './entities/application-status-log.entity.js';
import { PaymentEntity } from '../payments/entities/payment.entity.js';
import { RefundEntity } from '../payments/entities/refund.entity.js';
import { StripeWebhookEventEntity } from '../payments/entities/stripe-webhook-event.entity.js';
import { StripeWebhookController } from './stripe-webhook.controller.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ApplicationEntity,
      ApplicantEntity,
      ApplicationStatusLogEntity,
      PaymentEntity,
      RefundEntity,
      StripeWebhookEventEntity,
    ]),
    PackagesModule,
    PaymentsModule,
    EventsModule,
    StorageModule,
  ],
  controllers: [ApplicationsController, AdminApplicationsController, StripeWebhookController],
  providers: [ApplicationsService, ApplicationNotificationsService],
  exports: [ApplicationsService],
})
export class ApplicationsModule {}
