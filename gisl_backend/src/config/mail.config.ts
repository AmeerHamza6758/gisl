import { registerAs } from '@nestjs/config';

const int = (value: string | undefined, fallback: number) => {
  const parsed = parseInt(value ?? '', 10);
  return Number.isFinite(parsed) ? parsed : fallback;
};

export default registerAs('mail', () => ({
  host: process.env.MAIL_HOST || '',
  port: int(process.env.MAIL_PORT, 587),
  secure: process.env.MAIL_SECURE === 'true',
  user: process.env.MAIL_USER || '',
  password: process.env.MAIL_PASSWORD || '',
  from: process.env.MAIL_FROM || 'noreply@globalinstituteforsustainableleadership.org',
  fromName: process.env.MAIL_FROM_NAME || 'GISL',
  replyTo: process.env.MAIL_REPLY_TO || '',
  supportEmail:
    process.env.MAIL_SUPPORT_EMAIL || 'info@globalinstituteforsustainableleadership.org',

  poolMaxConnections: int(process.env.MAIL_POOL_MAX_CONNECTIONS, 5),
  rateLimitPerSecond: int(process.env.MAIL_RATE_LIMIT_PER_SECOND, 10),

  pollIntervalMs: int(process.env.MAIL_POLL_INTERVAL_MS, 5000),
  batchSize: int(process.env.MAIL_BATCH_SIZE, 20),
  maxAttempts: int(process.env.MAIL_MAX_ATTEMPTS, 8),
}));
