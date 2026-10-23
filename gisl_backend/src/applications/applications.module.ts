import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StorageModule } from '../common/storage/storage.module.js';
import { PackagesModule } from '../packages/packages.module.js';
import { PaymentsModule } from '../payments/payments.module.js';
import { AdminApplicationsController } from './admin-applications.controller.js';
import { ApplicationsController } from './applications.controller.js';
import { ApplicationsService } from './applications.service.js';
import { ApplicationEntity } from './entities/application.entity.js';
import { StripeWebhookController } from './stripe-webhook.controller.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([ApplicationEntity]),
    PackagesModule,
    PaymentsModule,
    StorageModule,
  ],
  controllers: [ApplicationsController, AdminApplicationsController, StripeWebhookController],
  providers: [ApplicationsService],
})
export class ApplicationsModule {}
