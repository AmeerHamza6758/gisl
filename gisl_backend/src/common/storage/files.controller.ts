import { Controller, Get, NotFoundException, Param, Res, StreamableFile } from '@nestjs/common';
import type { Response } from 'express';
import { isPublicKey, StorageService } from './storage.service.js';

/**
 * Proxies public files (event logos etc.) out of the private bucket.
 * Private keys (CVs) are never served here — only via the guarded admin API.
 */
@Controller('files')
export class FilesController {
  constructor(private readonly storage: StorageService) {}

  @Get('*path')
  async getPublicFile(
    @Param('path') path: string | string[],
    @Res({ passthrough: true }) res: Response,
  ) {
    const key = Array.isArray(path) ? path.join('/') : path;
    if (!isPublicKey(key)) {
      throw new NotFoundException('File not found');
    }

    const file = await this.storage.read(key);
    res.set({
      'Cache-Control': file.cacheControl ?? 'public, max-age=86400',
      'X-Content-Type-Options': 'nosniff',
      // Uploaded SVGs must not run scripts on the API origin
      'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; sandbox",
      'Cross-Origin-Resource-Policy': 'cross-origin',
    });
    return new StreamableFile(file.stream, {
      type: file.contentType ?? 'application/octet-stream',
      length: file.contentLength,
      disposition: 'inline',
    });
  }
}
