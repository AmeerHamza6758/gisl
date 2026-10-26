import { randomUUID } from 'node:crypto';
import type { Readable } from 'node:stream';

export type FileVisibility = 'public' | 'private';

export interface SaveFileOptions {
  folder: string;
  extension: string;
  contentType: string;
  visibility: FileVisibility;
}

export interface StoredFile {
  key: string;
  url: string;
  size: number;
}

export abstract class StorageService {
  abstract save(buffer: Buffer, options: SaveFileOptions): Promise<StoredFile>;
  abstract read(key: string): Promise<Readable>;
  abstract delete(key: string): Promise<void>;
  abstract getUrl(key: string): string;
}

const SAFE_SEGMENT = /[^a-z0-9-]/g;

export function buildStorageKey({ folder, extension, visibility }: SaveFileOptions): string {
  const safeFolder = folder.toLowerCase().replace(SAFE_SEGMENT, '-');
  const safeExtension = extension.toLowerCase().replace(SAFE_SEGMENT, '') || 'bin';
  return `${visibility}/${safeFolder}/${randomUUID()}.${safeExtension}`;
}
