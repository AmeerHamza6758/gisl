import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestExpressApplication } from '@nestjs/platform-express';
import helmet from 'helmet';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    logger: ['error', 'warn', 'log'],
    rawBody: true,
  });

  const config = app.get(ConfigService);
  const port = Number(config.get<number>('app.port') ?? 4000);
  const apiPrefix = config.get<string>('app.apiPrefix') || 'api/v1';
  const isProduction = config.get<boolean>('app.isProduction') ?? false;
  const frontendUrl = config.get<string>('app.frontendUrl') || 'http://localhost:3000';
  const adminUrl = config.get<string>('app.adminUrl') || 'http://localhost:3001';

  if (isProduction) app.set('trust proxy', 1);

  app.setGlobalPrefix(apiPrefix, { exclude: ['payments/stripe/webhook'] });

  const allowedOrigins: (string | RegExp)[] = [frontendUrl, adminUrl];
  if (!isProduction) {
    allowedOrigins.push(/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/);
  }

  app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));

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