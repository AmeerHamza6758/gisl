import { Controller, Headers, HttpCode, Logger, Post, Req } from '@nestjs/common';
import type { RawBodyRequest } from '@nestjs/common';
import type { Request } from 'express';
import type Stripe from 'stripe';
import { StripeService } from '../payments/stripe.service.js';
import { ApplicationsService } from './applications.service.js';

@Controller()
export class StripeWebhookController {
  private readonly logger = new Logger(StripeWebhookController.name);

  constructor(
    private readonly stripeService: StripeService,
    private readonly applicationsService: ApplicationsService,
  ) {}

  @Post('payments/stripe/webhook')
  @HttpCode(200)
  async handle(
    @Req() req: RawBodyRequest<Request>,
    @Headers('stripe-signature') signature: string | undefined,
  ) {
    let event: Stripe.Event;

    try {
      event = this.stripeService.constructWebhookEvent(req.rawBody, signature);
    } catch (err: any) {
      this.logger.warn(`Stripe signature verification failed: ${err?.message}`);
      throw err;
    }

    await this.applicationsService.handleStripeEvent(event);
    return { received: true };
  }
}
