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
  /** Backend URL for public files; private files have none and are streamed by guarded routes */
  url: string | null;
  size: number;
}

export interface FileStream {
  stream: Readable;
  contentType?: string;
  contentLength?: number;
  cacheControl?: string;
}

export abstract class StorageService {
  abstract save(buffer: Buffer, options: SaveFileOptions): Promise<StoredFile>;
  abstract read(key: string): Promise<FileStream>;
  abstract delete(key: string): Promise<void>;
  abstract getUrl(key: string): string;
}

const SAFE_SEGMENT = /[^a-z0-9-]/g;

export function buildStorageKey({ folder, extension, visibility }: SaveFileOptions): string {
  const safeFolder = folder.toLowerCase().replace(SAFE_SEGMENT, '-');
  const safeExtension = extension.toLowerCase().replace(SAFE_SEGMENT, '') || 'bin';
  return `${visibility}/${safeFolder}/${randomUUID()}.${safeExtension}`;
}

/** Only keys produced by `buildStorageKey` under `public/` may be served without auth */
const PUBLIC_KEY = /^public\/[a-z0-9-]+\/[0-9a-f-]{36}\.[a-z0-9]+$/;

export function isPublicKey(key: string): boolean {
  return PUBLIC_KEY.test(key);
}
