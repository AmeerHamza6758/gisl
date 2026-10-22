import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule, TypeOrmModuleOptions } from '@nestjs/typeorm';
import appConfig from './config/app.config.js';
import databaseConfig from './config/database.config.js';
import jwtConfig from './config/jwt.config.js';
import redisConfig from './config/redis.config.js';
import { CommonModule } from './common/common.module.js';
import { AuthModule } from './auth/auth.module.js';
import { FaqsModule } from './faqs/faqs.module.js';
import { AdminModule } from './admin/admin.module.js';
import { CountriesModule } from './countries/countries.module.js';
import { ContactModule } from './contact/contact.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig, databaseConfig, jwtConfig, redisConfig],
      envFilePath: ['.env'],
      cache: true,
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) =>
        config.get<TypeOrmModuleOptions>('database') as TypeOrmModuleOptions,
    }),
    CommonModule,
    AuthModule,
    FaqsModule,
    AdminModule,
    CountriesModule,
    ContactModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
