import { registerAs } from '@nestjs/config';

export default registerAs('stripe', () => ({
  secretKey: process.env.STRIPE_SECRET_KEY || '',
  publishableKey: process.env.STRIPE_PUBLISHABLE_KEY || '',
  webhookSecret: process.env.STRIPE_WEBHOOK_SECRET || '',
  successUrl:
    process.env.STRIPE_SUCCESS_URL ||
    `${(process.env.FRONTEND_URL || 'http://localhost:3000').replace(/\/+$/, '')}/events/{slug}/apply/success?session_id={CHECKOUT_SESSION_ID}`,
  cancelUrl:
    process.env.STRIPE_CANCEL_URL ||
    `${(process.env.FRONTEND_URL || 'http://localhost:3000').replace(/\/+$/, '')}/events/{slug}/apply?cancelled=true`,
}));

