import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  DeleteObjectCommand,
  GetObjectCommand,
  NoSuchKey,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { Readable } from 'node:stream';
import type { S3Settings } from '../../config/storage.config.js';
import { buildStorageKey, SaveFileOptions, StorageService, StoredFile } from './storage.service.js';

const CACHE_CONTROL = {
  public: 'public, max-age=31536000, immutable',
  private: 'private, no-store',
} as const;

@Injectable()
export class S3StorageService extends StorageService {
  private readonly logger = new Logger(S3StorageService.name);
  private readonly client: S3Client;
  private readonly bucket: string;
  private readonly baseUrl: string;

  constructor(config: ConfigService) {
    super();
    const settings = config.get<S3Settings>('storage.s3');
    if (!settings?.region || !settings.bucket) {
      throw new Error('S3 storage requires AWS_REGION and AWS_S3_BUCKET');
    }

    this.client = new S3Client({
      region: settings.region,
      ...(settings.accessKeyId && settings.secretAccessKey
        ? {
            credentials: {
              accessKeyId: settings.accessKeyId,
              secretAccessKey: settings.secretAccessKey,
            },
          }
        : {}),
    });
    this.bucket = settings.bucket;
    this.baseUrl = `https://${settings.bucket}.s3.${settings.region}.amazonaws.com`;
  }

  async save(buffer: Buffer, options: SaveFileOptions): Promise<StoredFile> {
    const key = buildStorageKey(options);

    await this.client.send(
      new PutObjectCommand({
        Bucket: this.bucket,
        Key: key,
        Body: buffer,
        ContentType: options.contentType,
        ContentLength: buffer.length,
        CacheControl: CACHE_CONTROL[options.visibility],
      }),
    );

    return { key, url: this.getUrl(key), size: buffer.length };
  }

  async read(key: string): Promise<Readable> {
    try {
      const result = await this.client.send(
        new GetObjectCommand({ Bucket: this.bucket, Key: key }),
      );
      if (!(result.Body instanceof Readable)) {
        throw new NotFoundException('File not found');
      }
      return result.Body;
    } catch (error) {
      if (error instanceof NoSuchKey || this.isNotFound(error)) {
        throw new NotFoundException('File not found');
      }
      throw error;
    }
  }

  async delete(key: string): Promise<void> {
    try {
      await this.client.send(new DeleteObjectCommand({ Bucket: this.bucket, Key: key }));
    } catch (error) {
      this.logger.warn(`Could not delete ${key}: ${(error as Error).message}`);
    }
  }

  getUrl(key: string): string {
    return `${this.baseUrl}/${key.split('/').map(encodeURIComponent).join('/')}`;
  }

  private isNotFound(error: unknown): boolean {
    const status = (error as { $metadata?: { httpStatusCode?: number } })?.$metadata
      ?.httpStatusCode;
    return status === 404;
  }
}
