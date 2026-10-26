import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module.js';
import { existsSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    logger: ['error', 'warn', 'log'],
    // Keeps req.rawBody for Stripe webhook signature verification
    rawBody: true,
  });

  // Serve local uploads folder statically for public files (e.g. event logos)
  const uploadDir = fileURLToPath(new URL('../uploads', import.meta.url));
  if (!existsSync(uploadDir)) {
    mkdirSync(uploadDir, { recursive: true });
  }
  app.useStaticAssets(uploadDir, {
    prefix: '/uploads/',
  });

  const config = app.get(ConfigService);
  const port = Number(config.get<number>('app.port') ?? config.get('PORT') ?? 3002);
  const apiPrefix = config.get<string>('app.apiPrefix') || 'api/v1';
  const frontendUrl = config.get<string>('app.frontendUrl') || 'http://localhost:3001';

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

  const allowedOrigins: (string | RegExp)[] = [
    frontendUrl,
    /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/,
  ];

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
  logger.log(`Server: http://localhost:${port}/${apiPrefix}`);
  logger.log(`CORS: ${frontendUrl}`);
}
void bootstrap();