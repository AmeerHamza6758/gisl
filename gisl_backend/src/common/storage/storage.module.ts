import { Global, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MulterModule } from '@nestjs/platform-express';
import multer from 'multer';
import { LocalStorageService } from './local-storage.service.js';
import { StorageService } from './storage.service.js';

/**
 * Global Storage & Multer module.
 * Provides global MulterModule options and StorageService across all NestJS modules.
 */
@Global()
@Module({
  imports: [
    MulterModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        storage: multer.memoryStorage(),
        limits: {
          fileSize: config.get<number>('storage.maxFileSize') || 15 * 1024 * 1024,
          files: config.get<number>('storage.maxFiles') || 10,
        },
      }),
    }),
  ],
  providers: [{ provide: StorageService, useClass: LocalStorageService }],
  exports: [StorageService, MulterModule],
})
export class StorageModule {}
