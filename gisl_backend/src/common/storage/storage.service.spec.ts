import { describe, it, expect, afterEach } from 'vitest';
import { ConfigService } from '@nestjs/config';
import { LocalStorageService } from './local-storage.service.js';
import { Readable } from 'node:stream';

describe('LocalStorageService', () => {
  const config = new ConfigService({
    app: {
      port: 3002,
      backendUrl: 'http://localhost:3002',
    },
  });

  const storage = new LocalStorageService(config);
  let savedKey: string | null = null;

  afterEach(async () => {
    if (savedKey) {
      await storage.delete(savedKey);
      savedKey = null;
    }
  });

  it('should save a file to disk and return key and url', async () => {
    const content = Buffer.from('Hello Local Storage Test');
    const stored = await storage.save(content, {
      folder: 'test',
      extension: 'txt',
      contentType: 'text/plain',
      visibility: 'public',
    });

    savedKey = stored.key;
    expect(stored.size).toBe(content.length);
    expect(stored.key).toMatch(/^public\/test\/[a-f0-9-]+\.txt$/);
    expect(stored.url).toBe(`http://localhost:3002/uploads/${stored.key}`);
  });

  it('should read a saved file as a stream', async () => {
    const content = Buffer.from('Stream test content');
    const stored = await storage.save(content, {
      folder: 'test',
      extension: 'txt',
      contentType: 'text/plain',
      visibility: 'private',
    });
    savedKey = stored.key;

    const stream = await storage.read(stored.key);
    expect(stream).toBeInstanceOf(Readable);

    const chunks: Buffer[] = [];
    for await (const chunk of stream) {
      chunks.push(Buffer.from(chunk));
    }
    const resultBuffer = Buffer.concat(chunks);
    expect(resultBuffer.toString()).toBe('Stream test content');
  });

  it('should delete a saved file', async () => {
    const content = Buffer.from('To be deleted');
    const stored = await storage.save(content, {
      folder: 'test',
      extension: 'txt',
      contentType: 'text/plain',
      visibility: 'public',
    });

    await storage.delete(stored.key);
    await expect(storage.read(stored.key)).rejects.toThrow('File not found');
  });
});
