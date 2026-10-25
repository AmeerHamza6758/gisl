import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StripeService } from './stripe.service.js';
import { PaymentEntity } from './entities/payment.entity.js';
import { RefundEntity } from './entities/refund.entity.js';
import { StripeWebhookEventEntity } from './entities/stripe-webhook-event.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      PaymentEntity,
      RefundEntity,
      StripeWebhookEventEntity,
    ]),
  ],
  providers: [StripeService],
  exports: [StripeService, TypeOrmModule],
})
export class PaymentsModule {}
