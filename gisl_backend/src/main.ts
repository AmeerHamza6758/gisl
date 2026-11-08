import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    logger: ['error', 'warn', 'log'],
    // Keeps req.rawBody for Stripe webhook signature verification
    rawBody: true,
  });

  const config = app.get(ConfigService);
  const port = Number(config.get<number>('app.port') ?? 4000);
  const apiPrefix = config.get<string>('app.apiPrefix') || 'api/v1';
  const isProduction = config.get<boolean>('app.isProduction') ?? false;
  const frontendUrl = config.get<string>('app.frontendUrl') || 'http://localhost:3000';
  const adminUrl = config.get<string>('app.adminUrl') || 'http://localhost:3001';

  // Behind nginx / a load balancer: trust X-Forwarded-* so req.ip and req.protocol are correct
  if (isProduction) app.set('trust proxy', 1);

  app.setGlobalPrefix(apiPrefix, {
    exclude: [
      'payments/stripe/webhook',
      'payments/webhook',
      'webhooks/stripe',
      'webhook/stripe',
      'webhooks',
      'webhook',
      'api/v1/payments/stripe/webhook',
      'api/v1/payments/webhook',
      'api/v1/webhooks/stripe',
      'api/v1/webhook/stripe',
      'api/v1/webhooks',
      'api/v1/webhook',
    ],
  });

  // Website + admin panel; any localhost port is allowed only outside production
  const allowedOrigins: (string | RegExp)[] = [frontendUrl, adminUrl];
  if (!isProduction) {
    allowedOrigins.push(/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/);
  }

  app.enableCors({
    origin: allowedOrigins,
    credentials: true,
    methods: ['GET', 'POST', 'PATCH', 'PUT', 'DELETE', 'OPTIONS'],
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  await app.listen(port);

  const logger = new Logger('Bootstrap');
  logger.log(`Env: ${config.get<string>('app.env')} | Port: ${port} | Prefix: /${apiPrefix}`);
  logger.log(`CORS: ${allowedOrigins.map(String).join(', ')}`);
}
void bootstrap();