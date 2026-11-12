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
import {
  buildStorageKey,
  FileStream,
  SaveFileOptions,
  StorageService,
  StoredFile,
} from './storage.service.js';

const CACHE_CONTROL = {
  public: 'public, max-age=31536000, immutable',
  private: 'private, no-store',
} as const;

/**
 * Every file lives in the private S3 bucket, split by prefix:
 * - `public/...`  (event logos) → proxied through `GET /files/public/...`
 * - `private/...` (CVs)         → only via the guarded admin API
 */
@Injectable()
export class S3StorageService extends StorageService {
  private readonly logger = new Logger(S3StorageService.name);
  private readonly client: S3Client;
  private readonly bucket: string;
  private readonly filesBaseUrl: string;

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

    const port = config.get<number>('app.port') ?? 3000;
    const backendUrl = (config.get<string>('app.backendUrl') || `http://localhost:${port}`).replace(
      /\/+$/,
      '',
    );
    const apiPrefix = (config.get<string>('app.apiPrefix') || 'api/v1').replace(/^\/+|\/+$/g, '');
    this.filesBaseUrl = `${backendUrl}/${apiPrefix}/files`;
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

    return {
      key,
      url: options.visibility === 'public' ? this.getUrl(key) : null,
      size: buffer.length,
    };
  }

  async read(key: string): Promise<FileStream> {
    try {
      const result = await this.client.send(
        new GetObjectCommand({ Bucket: this.bucket, Key: key }),
      );
      if (!(result.Body instanceof Readable)) {
        throw new NotFoundException('File not found');
      }
      return {
        stream: result.Body,
        contentType: result.ContentType,
        contentLength: result.ContentLength,
        cacheControl: result.CacheControl,
      };
    } catch (error) {
      if (error instanceof NoSuchKey || this.isNotFound(error)) {
        throw new NotFoundException('File not found');
      }
      if (this.statusOf(error) === 403) {
        this.logger.warn(`Access denied reading ${key}; treating as missing`);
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
    return `${this.filesBaseUrl}/${key.split('/').map(encodeURIComponent).join('/')}`;
  }

  private isNotFound(error: unknown): boolean {
    return this.statusOf(error) === 404;
  }

  private statusOf(error: unknown): number | undefined {
    return (error as { $metadata?: { httpStatusCode?: number } })?.$metadata?.httpStatusCode;
  }
}
