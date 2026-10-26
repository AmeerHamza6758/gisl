import {
  BadRequestException,
  Controller,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard.js';
import { StorageService } from '../common/storage/storage.service.js';
import { imageUploadOptions } from '../common/utils/multer-options.js';

const IMAGE_EXTENSIONS: Record<string, string> = {
  'image/png': 'png',
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/svg+xml': 'svg',
  'image/webp': 'webp',
};

@UseGuards(JwtAuthGuard)
@Controller('admin/upload')
export class AdminUploadController {
  constructor(private readonly storageService: StorageService) {}

  /** Upload single image (e.g. event logo, emblem) */
  @Post()
  @UseInterceptors(FileInterceptor('file', imageUploadOptions))
  async uploadImage(@UploadedFile() file: Express.Multer.File | undefined) {
    if (!file) {
      throw new BadRequestException('Please select an image file to upload (PNG, JPG, SVG, WebP).');
    }

    const stored = await this.storageService.save(file.buffer, {
      folder: 'logos',
      extension: IMAGE_EXTENSIONS[file.mimetype.toLowerCase()] ?? 'png',
      contentType: file.mimetype,
      visibility: 'public',
    });

    return {
      message: 'Logo picture uploaded successfully',
      data: {
        url: stored.url,
        key: stored.key,
        size: stored.size,
        mimetype: file.mimetype,
        filename: file.originalname,
      },
    };
  }
}
