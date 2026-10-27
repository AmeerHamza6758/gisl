import { describe, it, expect, vi, afterEach } from 'vitest';
import { ConfigService } from '@nestjs/config';
import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { Readable } from 'node:stream';
import { S3StorageService } from './s3-storage.service.js';
import { isPublicKey } from './storage.service.js';

describe('S3StorageService', () => {
  const config = new ConfigService({
    app: { port: 3000, apiPrefix: 'api/v1', backendUrl: 'https://api.example.com/' },
    storage: { s3: { region: 'eu-central-1', bucket: 'test-bucket', accessKeyId: '', secretAccessKey: '' } },
  });
  const storage = new S3StorageService(config);
  const send = vi.spyOn(S3Client.prototype, 'send');

  afterEach(() => send.mockReset());

  it('uploads public files and returns a backend proxy url', async () => {
    send.mockResolvedValueOnce({} as never);
    const stored = await storage.save(Buffer.from('logo'), {
      folder: 'logos',
      extension: 'png',
      contentType: 'image/png',
      visibility: 'public',
    });

    expect(stored.key).toMatch(/^public\/logos\/[a-f0-9-]+\.png$/);
    expect(stored.url).toBe(`https://api.example.com/api/v1/files/${stored.key}`);
    const command = send.mock.calls[0][0] as PutObjectCommand;
    expect(command).toBeInstanceOf(PutObjectCommand);
    expect(command.input).toMatchObject({ Bucket: 'test-bucket', Key: stored.key, ContentType: 'image/png' });
  });

  it('never exposes a url for private files', async () => {
    send.mockResolvedValueOnce({} as never);
    const stored = await storage.save(Buffer.from('%PDF'), {
      folder: 'cv',
      extension: 'pdf',
      contentType: 'application/pdf',
      visibility: 'private',
    });

    expect(stored.key).toMatch(/^private\/cv\/[a-f0-9-]+\.pdf$/);
    expect(stored.url).toBeNull();
    expect(isPublicKey(stored.key)).toBe(false);
  });

  it('reads an object as a stream with its metadata', async () => {
    send.mockResolvedValueOnce({
      Body: Readable.from([Buffer.from('content')]),
      ContentType: 'application/pdf',
      ContentLength: 7,
    } as never);

    const file = await storage.read('private/cv/x.pdf');
    expect(send.mock.calls[0][0]).toBeInstanceOf(GetObjectCommand);
    expect(file.contentType).toBe('application/pdf');
    expect(file.contentLength).toBe(7);
  });

  it('maps a missing object to NotFoundException', async () => {
    send.mockRejectedValueOnce(Object.assign(new Error('missing'), { $metadata: { httpStatusCode: 404 } }));
    await expect(storage.read('private/cv/missing.pdf')).rejects.toThrow('File not found');
  });

  it('deletes objects and swallows delete errors', async () => {
    send.mockRejectedValueOnce(new Error('network'));
    await expect(storage.delete('private/cv/x.pdf')).resolves.toBeUndefined();
    expect(send.mock.calls[0][0]).toBeInstanceOf(DeleteObjectCommand);
  });
});

describe('isPublicKey', () => {
  it('only accepts generated public keys', () => {
    expect(isPublicKey('public/logos/0b8c7a52-5f3e-4c38-9d55-1f2a3b4c5d6e.png')).toBe(true);
    expect(isPublicKey('private/cv/0b8c7a52-5f3e-4c38-9d55-1f2a3b4c5d6e.pdf')).toBe(false);
    expect(isPublicKey('public/../private/cv/0b8c7a52-5f3e-4c38-9d55-1f2a3b4c5d6e.pdf')).toBe(false);
  });
});
