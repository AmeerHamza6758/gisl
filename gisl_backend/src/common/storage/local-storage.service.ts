import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { randomUUID } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { access, mkdir, unlink, writeFile } from 'node:fs/promises';
import { dirname, resolve, sep } from 'node:path';
import type { Readable } from 'node:stream';
import { StorageService, StoredFile } from './storage.service.js';

/** Stores files on the server's disk, outside any publicly served folder. */
@Injectable()
export class LocalStorageService extends StorageService {
  private readonly logger = new Logger(LocalStorageService.name);
  private readonly root: string;

  constructor(config: ConfigService) {
    super();
    this.root = resolve(config.get<string>('storage.localDir') ?? 'storage');
  }

  async save(folder: string, buffer: Buffer, extension: string): Promise<StoredFile> {
    const key = `${folder}/${randomUUID()}.${extension}`;
    const path = this.resolveKey(key);
    await mkdir(dirname(path), { recursive: true });
    await writeFile(path, buffer);
    return { key, size: buffer.length };
  }

  async read(key: string): Promise<Readable> {
    const path = this.resolveKey(key);
    try {
      await access(path);
    } catch {
      throw new NotFoundException('File not found');
    }
    return createReadStream(path);
  }

  async delete(key: string): Promise<void> {
    try {
      await unlink(this.resolveKey(key));
    } catch (error) {
      // Deleting is best-effort cleanup; a missing file is not an error
      this.logger.warn(`Could not delete ${key}: ${(error as Error).message}`);
    }
  }

  /** Maps a key to a path and refuses anything that escapes the storage root */
  private resolveKey(key: string): string {
    const path = resolve(this.root, key);
    if (!path.startsWith(this.root + sep)) {
      throw new NotFoundException('File not found');
    }
    return path;
  }
}
