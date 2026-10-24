import { BadRequestException } from '@nestjs/common';
import type { MulterOptions } from '@nestjs/platform-express/multer/interfaces/multer-options.interface.js';
import type {} from 'multer';

const MB = 1024 * 1024;

/** Supported image MIME types */
export const ALLOWED_IMAGE_MIME_TYPES = [
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/svg+xml',
  'image/webp',
];

/** Supported document MIME types */
export const ALLOWED_DOC_MIME_TYPES = [
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

/** Generic image filter for logos, emblems, and photos */
export const imageFileFilter: MulterOptions['fileFilter'] = (_req, file, callback) => {
  if (!ALLOWED_IMAGE_MIME_TYPES.includes(file.mimetype.toLowerCase())) {
    return callback(
      new BadRequestException(
        `Invalid file format (${file.mimetype}). Only PNG, JPG, JPEG, SVG, and WebP are allowed.`,
      ),
      false,
    );
  }
  callback(null, true);
};

/** PDF filter for resumes and documents */
export const pdfFileFilter: MulterOptions['fileFilter'] = (_req, file, callback) => {
  if (file.mimetype.toLowerCase() !== 'application/pdf') {
    return callback(new BadRequestException('Only PDF documents are allowed.'), false);
  }
  callback(null, true);
};

/** Preset options for single image uploads (max 5MB) */
export const imageUploadOptions: MulterOptions = {
  limits: {
    fileSize: 5 * MB,
    files: 1,
  },
  fileFilter: imageFileFilter,
};

/** Preset options for document uploads (max 10MB) */
export const documentUploadOptions: MulterOptions = {
  limits: {
    fileSize: 10 * MB,
    files: 1,
  },
  fileFilter: pdfFileFilter,
};

/** Builder for custom multer options */
export function createUploadOptions(options: {
  maxSizeMB?: number;
  maxFiles?: number;
  allowedMimeTypes?: string[];
}): MulterOptions {
  const { maxSizeMB = 10, maxFiles = 1, allowedMimeTypes } = options;

  return {
    limits: {
      fileSize: maxSizeMB * MB,
      files: maxFiles,
    },
    fileFilter: (_req, file, callback) => {
      if (allowedMimeTypes && !allowedMimeTypes.includes(file.mimetype.toLowerCase())) {
        return callback(
          new BadRequestException(
            `Unsupported file format (${file.mimetype}). Allowed: ${allowedMimeTypes.join(', ')}`,
          ),
          false,
        );
      }
      callback(null, true);
    },
  };
}
