import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestExpressApplication } from '@nestjs/platform-express';
import { resolve } from 'node:path';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    logger: ['error', 'warn', 'log'],
    // Keeps req.rawBody for Stripe webhook signature verification
    rawBody: true,
  });

  const config = app.get(ConfigService);
  const port = config.get<number>('app.port') || 3000;
  const apiPrefix = config.get<string>('app.apiPrefix') || 'api/v1';
  const frontendUrl = config.get<string>('app.frontendUrl') || 'http://localhost:3001';
  const storageDir = resolve(config.get<string>('storage.localDir') || 'storage');

  app.setGlobalPrefix(apiPrefix);

  // Serve static assets from storage directory for uploads
  app.useStaticAssets(storageDir, {
    prefix: '/uploads/',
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