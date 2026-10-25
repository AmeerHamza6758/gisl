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

export interface CheckoutSessionInput {
  amount: number;
  currency: string;
  email: string;
  name: string;
  reference: string;
  eventSlug: string;
  packageSlug: string;
  packageName: string;
  metadata: Record<string, string>;
  successUrl?: string;
  cancelUrl?: string;
}

/** Statuses in which an existing PaymentIntent can still be reused for a retry */
const REUSABLE_STATUSES: Stripe.PaymentIntent.Status[] = [
  'requires_payment_method',
  'requires_confirmation',
  'requires_action',
];

@Injectable()
export class StripeService {
  private readonly client: Stripe | null;
  private readonly webhookSecret: string;
  private readonly defaultSuccessUrl: string;
  private readonly defaultCancelUrl: string;

  constructor(config: ConfigService) {
    const secretKey = config.get<string>('stripe.secretKey');
    this.webhookSecret = config.get<string>('stripe.webhookSecret') ?? '';
    this.defaultSuccessUrl =
      config.get<string>('stripe.successUrl') ??
      'http://localhost:3000/events/{slug}/apply/success?session_id={CHECKOUT_SESSION_ID}';
    this.defaultCancelUrl =
      config.get<string>('stripe.cancelUrl') ??
      'http://localhost:3000/events/{slug}/apply?cancelled=true';

    this.client = secretKey ? new Stripe(secretKey) : null;
  }

  /**
   * Creates a hosted Stripe Checkout Session where applicants can safely enter card details.
   */
  async createCheckoutSession(input: CheckoutSessionInput): Promise<Stripe.Checkout.Session> {
    const stripe = this.getClient();

    const successUrl = (input.successUrl || this.defaultSuccessUrl)
      .replace('{slug}', encodeURIComponent(input.eventSlug));
    const cancelUrl = (input.cancelUrl || this.defaultCancelUrl)
      .replace('{slug}', encodeURIComponent(input.eventSlug));

    return stripe.checkout.sessions.create({
      allowed_payment_method_types: ['card'],
      mode: 'payment',
      customer_email: input.email,
      line_items: [
        {
          price_data: {
            currency: input.currency.toLowerCase(),
            unit_amount: input.amount,
            product_data: {
              name: `${input.packageName} (${input.reference})`,
              description: `Application for event: ${input.eventSlug}`,
            },
          },
          quantity: 1,
        },
      ],
      success_url: successUrl,
      cancel_url: cancelUrl,
      metadata: input.metadata,
    });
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
      allowed_payment_method_types: ['card'],
    });
  }

  retrievePaymentIntent(id: string): Promise<Stripe.PaymentIntent> {
    return this.getClient().paymentIntents.retrieve(id);
  }

  retrieveCheckoutSession(id: string): Promise<Stripe.Checkout.Session> {
    return this.getClient().checkout.sessions.retrieve(id, {
      expand: ['payment_intent', 'customer'],
    });
  }

  /**
   * Issues a full or partial refund via Stripe.
   */
  async createRefund(
    paymentIntentId: string,
    amountMinor?: number,
    reason?: 'duplicate' | 'fraudulent' | 'requested_by_customer',
  ): Promise<Stripe.Refund> {
    const stripe = this.getClient();
    return stripe.refunds.create({
      payment_intent: paymentIntentId,
      amount: amountMinor,
      reason: reason ?? 'requested_by_customer',
    });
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
