import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { createReadStream, existsSync, promises as fs } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { Readable } from 'node:stream';
import { fileURLToPath } from 'node:url';
import { buildStorageKey, SaveFileOptions, StorageService, StoredFile } from './storage.service.js';

@Injectable()
export class LocalStorageService extends StorageService {
  private readonly logger = new Logger(LocalStorageService.name);
  private readonly uploadDir: string;
  private readonly baseUrl: string;

  constructor(config: ConfigService) {
    super();
    // Default to 'uploads' directory in gisl_backend root
    const backendRoot = fileURLToPath(new URL('../../../', import.meta.url));
    this.uploadDir = resolve(backendRoot, 'uploads');

    const port = Number(config.get<number>('app.port') ?? config.get('PORT') ?? 3002);
    const backendUrl = config.get<string>('app.backendUrl') || process.env.BACKEND_URL;
    this.baseUrl = backendUrl ? backendUrl.replace(/\/+$/, '') : `http://localhost:${port}`;
  }

  async save(buffer: Buffer, options: SaveFileOptions): Promise<StoredFile> {
    const key = buildStorageKey(options);
    const filePath = join(this.uploadDir, key);

    await fs.mkdir(dirname(filePath), { recursive: true });
    await fs.writeFile(filePath, buffer);

    return {
      key,
      url: this.getUrl(key),
      size: buffer.length,
    };
  }

  async read(key: string): Promise<Readable> {
    const filePath = join(this.uploadDir, key);
    if (!existsSync(filePath)) {
      throw new NotFoundException('File not found');
    }
    return createReadStream(filePath);
  }

  async delete(key: string): Promise<void> {
    const filePath = join(this.uploadDir, key);
    try {
      if (existsSync(filePath)) {
        await fs.unlink(filePath);
      }
    } catch (error) {
      this.logger.warn(`Could not delete local file ${key}: ${(error as Error).message}`);
    }
  }

  getUrl(key: string): string {
    return `${this.baseUrl}/uploads/${key.split('/').map(encodeURIComponent).join('/')}`;
  }
}
