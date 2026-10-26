import { Global, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MulterModule } from '@nestjs/platform-express';
import multer from 'multer';
import { LocalStorageService } from './local-storage.service.js';
// S3 storage service import (uncomment when S3 credentials are added in .env):
// import { S3StorageService } from './s3-storage.service.js';
import { StorageService } from './storage.service.js';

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
  providers: [
    // S3 Storage (commented out until credentials are added):
    // { provide: StorageService, useClass: S3StorageService },

    // Local Disk Storage fallback (saves files locally into backend uploads directory):
    { provide: StorageService, useClass: LocalStorageService },
  ],
  exports: [StorageService, MulterModule],
})
export class StorageModule {}
