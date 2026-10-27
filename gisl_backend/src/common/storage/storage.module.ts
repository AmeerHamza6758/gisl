import { Global, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MulterModule } from '@nestjs/platform-express';
import multer from 'multer';
import { FilesController } from './files.controller.js';
import { S3StorageService } from './s3-storage.service.js';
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
  controllers: [FilesController],
  providers: [{ provide: StorageService, useClass: S3StorageService }],
  exports: [StorageService, MulterModule],
})
export class StorageModule {}
