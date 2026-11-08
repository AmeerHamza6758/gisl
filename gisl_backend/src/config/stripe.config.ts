import { registerAs } from '@nestjs/config';

const frontendUrl = () => (process.env.FRONTEND_URL || 'http://localhost:3000').replace(/\/+$/, '');

export default registerAs('stripe', () => ({
  secretKey: process.env.STRIPE_SECRET_KEY || '',
  publishableKey: process.env.STRIPE_PUBLISHABLE_KEY || '',
  webhookSecret: process.env.STRIPE_WEBHOOK_SECRET || '',
  successUrl:
    process.env.STRIPE_SUCCESS_URL ||
    `${frontendUrl()}/events/{slug}/apply/success?session_id={CHECKOUT_SESSION_ID}`,
  cancelUrl:
    process.env.STRIPE_CANCEL_URL || `${frontendUrl()}/events/{slug}/apply?cancelled=true`,
}));
