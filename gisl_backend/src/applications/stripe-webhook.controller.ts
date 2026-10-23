import { Controller, Headers, HttpCode, Post, Req } from '@nestjs/common';
import type { RawBodyRequest } from '@nestjs/common';
import type { Request } from 'express';
import { StripeService } from '../payments/stripe.service.js';
import { ApplicationsService } from './applications.service.js';

/**
 * Stripe calls this after a payment succeeds or fails. The signature is verified
 * against the raw request body (enabled with `rawBody: true` in main.ts).
 */
@Controller('payments/stripe')
export class StripeWebhookController {
  constructor(
    private readonly stripeService: StripeService,
    private readonly applicationsService: ApplicationsService,
  ) {}

  @Post('webhook')
  @HttpCode(200)
  async handle(
    @Req() req: RawBodyRequest<Request>,
    @Headers('stripe-signature') signature: string | undefined,
  ) {
    const event = this.stripeService.constructWebhookEvent(req.rawBody, signature);
    await this.applicationsService.handleStripeEvent(event);
    return { received: true };
  }
}
