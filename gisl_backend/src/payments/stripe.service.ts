import {
  BadRequestException,
  Injectable,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Stripe from 'stripe';

export interface PaymentIntentInput {
  amount: number;
  currency: string;
  receiptEmail: string;
  description: string;
  metadata: Record<string, string>;
}

/** Statuses in which an existing PaymentIntent can still be reused for a retry */
const REUSABLE_STATUSES: Stripe.PaymentIntent.Status[] = [
  'requires_payment_method',
  'requires_confirmation',
  'requires_action',
];

/**
 * Thin wrapper around the Stripe SDK. The rest of the app never imports `stripe`
 * directly, so switching providers or mocking in tests touches one file.
 */
@Injectable()
export class StripeService {
  private readonly client: Stripe | null;
  private readonly webhookSecret: string;

  constructor(config: ConfigService) {
    const secretKey = config.get<string>('stripe.secretKey');
    this.webhookSecret = config.get<string>('stripe.webhookSecret') ?? '';
    // The app still boots without keys (e.g. local dev); payment calls then fail with 503
    this.client = secretKey ? new Stripe(secretKey) : null;
  }

  /**
   * Creates a PaymentIntent, or updates `existingId` when it is still payable,
   * so an applicant who retries doesn't leave abandoned intents behind.
   */
  async createOrReusePaymentIntent(
    input: PaymentIntentInput,
    existingId?: string | null,
  ): Promise<Stripe.PaymentIntent> {
    const stripe = this.getClient();

    if (existingId) {
      const existing = await stripe.paymentIntents.retrieve(existingId);
      if (REUSABLE_STATUSES.includes(existing.status)) {
        return stripe.paymentIntents.update(existingId, {
          amount: input.amount,
          currency: input.currency.toLowerCase(),
          receipt_email: input.receiptEmail,
          description: input.description,
          metadata: input.metadata,
        });
      }
    }

    return stripe.paymentIntents.create({
      amount: input.amount,
      currency: input.currency.toLowerCase(),
      receipt_email: input.receiptEmail,
      description: input.description,
      metadata: input.metadata,
      // Cards only (3-D Secure runs in Stripe's modal): no redirect-based methods,
      // which matches the website's Payment Element configuration
      allowed_payment_method_types: ['card'],
    });
  }

  retrievePaymentIntent(id: string): Promise<Stripe.PaymentIntent> {
    return this.getClient().paymentIntents.retrieve(id);
  }

  /** Verifies the `stripe-signature` header; rejects forged webhook calls */
  constructWebhookEvent(rawBody: Buffer | undefined, signature: string | undefined): Stripe.Event {
    if (!this.webhookSecret) {
      throw new ServiceUnavailableException('Stripe webhook secret is not configured');
    }
    if (!rawBody || !signature) {
      throw new BadRequestException('Missing Stripe signature or body');
    }
    try {
      return this.getClient().webhooks.constructEvent(rawBody, signature, this.webhookSecret);
    } catch {
      throw new BadRequestException('Invalid Stripe signature');
    }
  }

  private getClient(): Stripe {
    if (!this.client) {
      throw new ServiceUnavailableException('Payments are not configured');
    }
    return this.client;
  }
}
