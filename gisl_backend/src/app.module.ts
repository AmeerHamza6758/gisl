import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import appConfig from './config/app.config.js';
import databaseConfig from './config/database.config.js';
import jwtConfig from './config/jwt.config.js';
import redisConfig from './config/redis.config.js';
import storageConfig from './config/storage.config.js';
import stripeConfig from './config/stripe.config.js';
import mailConfig from './config/mail.config.js';
import { MailModule } from './mail/mail.module.js';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { CommonModule } from './common/common.module.js';
import { AuthModule } from './auth/auth.module.js';
import { FaqsModule } from './faqs/faqs.module.js';
import { AdminModule } from './admin/admin.module.js';
import { CountriesModule } from './countries/countries.module.js';
import { ContactModule } from './contact/contact.module.js';
import { PackagesModule } from './packages/packages.module.js';
import { ApplicationsModule } from './applications/applications.module.js';
import { EventsModule } from './events/events.module.js';
import { StorageModule } from './common/storage/storage.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

const envFilePaths = [
  fileURLToPath(new URL('../.env', import.meta.url)),
  resolve(process.cwd(), '.env'),
  resolve(process.cwd(), 'gisl_backend', '.env'),
];

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [
        appConfig,
        databaseConfig,
        jwtConfig,
        redisConfig,
        storageConfig,
        stripeConfig,
        mailConfig,
      ],
      envFilePath: envFilePaths,
      cache: true,
    }),
    StorageModule,
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) =>
        config.get<TypeOrmModuleOptions>('database') as TypeOrmModuleOptions,
    }),
    CommonModule,
    MailModule,
    AuthModule,
    FaqsModule,
    AdminModule,
    CountriesModule,
    ContactModule,
    PackagesModule,
    ApplicationsModule,
    EventsModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
