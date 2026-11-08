import { registerAs } from '@nestjs/config';

const trimSlash = (url: string) => url.replace(/\/+$/, '');

export default registerAs('app', () => ({
  env: process.env.NODE_ENV || 'development',
  isProduction: process.env.NODE_ENV === 'production',
  port: parseInt(process.env.PORT || '4000', 10),
  apiPrefix: process.env.API_PREFIX || 'api/v1',
  /** Public website (also used for Stripe redirect URLs and email links) */
  frontendUrl: trimSlash(process.env.FRONTEND_URL || 'http://localhost:3000'),
  /** Admin panel */
  adminUrl: trimSlash(process.env.ADMIN_URL || 'http://localhost:3001'),
  /** Public base URL of this API; file URLs (e.g. event logos) are built from it */
  backendUrl: trimSlash(process.env.BACKEND_URL || ''),
}));
