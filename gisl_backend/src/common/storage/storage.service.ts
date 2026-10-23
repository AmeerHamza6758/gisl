import type { Readable } from 'node:stream';

export interface StoredFile {
  /** Opaque key used to read/delete the file later, e.g. `cv/3f2a….pdf` */
  key: string;
  size: number;
}

/**
 * Private file storage. Inject `StorageService`; the implementation is chosen in
 * StorageModule (local disk today, Cloudflare R2 later) without touching callers.
 */
export abstract class StorageService {
  abstract save(folder: string, buffer: Buffer, extension: string): Promise<StoredFile>;
  abstract read(key: string): Promise<Readable>;
  abstract delete(key: string): Promise<void>;
}
