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
import fs from 'node:fs';
import path from 'node:path';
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

const MIME_TYPES: Record<string, string> = {
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  svg: 'image/svg+xml',
  webp: 'image/webp',
  gif: 'image/gif',
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
};

/**
 * Storage service:
 * - Public files (event logos, emblems, etc.) are stored locally on the server disk.
 * - Private files (applicant CVs / resumes) are securely stored in the AWS S3 bucket.
 */
@Injectable()
export class S3StorageService extends StorageService {
  private readonly logger = new Logger(S3StorageService.name);
  private readonly client: S3Client;
  private readonly bucket: string;
  private readonly filesBaseUrl: string;
  private readonly localUploadDir: string;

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
    this.localUploadDir = process.env.LOCAL_UPLOAD_DIR || path.resolve(process.cwd(), 'uploads');
  }

  async save(buffer: Buffer, options: SaveFileOptions): Promise<StoredFile> {
    const key = buildStorageKey(options);

    // 1. Public files (event logos, badges, images) -> stored on the local server filesystem
    if (options.visibility === 'public') {
      const filePath = path.join(this.localUploadDir, key);
      await fs.promises.mkdir(path.dirname(filePath), { recursive: true });
      await fs.promises.writeFile(filePath, buffer);

      return {
        key,
        url: this.getUrl(key),
        size: buffer.length,
      };
    }

    // 2. Private files (applicant CVs & resumes) -> stored in AWS S3 bucket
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
      url: null,
      size: buffer.length,
    };
  }

  async read(key: string): Promise<FileStream> {
    // 1. Public files read from local filesystem
    if (key.startsWith('public/')) {
      const filePath = path.join(this.localUploadDir, key);
      if (!fs.existsSync(filePath)) {
        throw new NotFoundException('File not found');
      }
      const stat = await fs.promises.stat(filePath);
      const ext = key.split('.').pop()?.toLowerCase() || '';
      const contentType = MIME_TYPES[ext] || 'application/octet-stream';

      return {
        stream: fs.createReadStream(filePath),
        contentType,
        contentLength: stat.size,
        cacheControl: CACHE_CONTROL.public,
      };
    }

    // 2. Private files (CVs) read from AWS S3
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
      throw error;
    }
  }

  async delete(key: string): Promise<void> {
    // 1. Public files delete from local filesystem
    if (key.startsWith('public/')) {
      const filePath = path.join(this.localUploadDir, key);
      try {
        if (fs.existsSync(filePath)) {
          await fs.promises.unlink(filePath);
        }
      } catch (error) {
        this.logger.warn(`Could not delete local file ${key}: ${(error as Error).message}`);
      }
      return;
    }

    // 2. Private files delete from AWS S3
    try {
      await this.client.send(new DeleteObjectCommand({ Bucket: this.bucket, Key: key }));
    } catch (error) {
      this.logger.warn(`Could not delete S3 object ${key}: ${(error as Error).message}`);
    }
  }

  getUrl(key: string): string {
    return `${this.filesBaseUrl}/${key.split('/').map(encodeURIComponent).join('/')}`;
  }

  private isNotFound(error: unknown): boolean {
    const status = (error as { $metadata?: { httpStatusCode?: number } })?.$metadata
      ?.httpStatusCode;
    return status === 404;
  }
}
