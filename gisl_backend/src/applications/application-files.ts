import { BadRequestException } from '@nestjs/common';
import type { MulterOptions } from '@nestjs/platform-express/multer/interfaces/multer-options.interface.js';
// Loads the `Express.Multer` type augmentation (tsconfig limits global `types`)
import type {} from 'multer';

export type UploadedDocument = Express.Multer.File;

export type ApplicationFileField = 'profilePhoto' | 'passport' | 'cv';

const MB = 1024 * 1024;

type FileKind = 'pdf' | 'jpg' | 'png' | 'webp';

interface FileRule {
  label: string;
  maxBytes: number;
  mimeTypes: Record<string, FileKind>;
  allowedText: string;
}

const PDF = { 'application/pdf': 'pdf' } as const;
const JPG_PNG = { 'image/jpeg': 'jpg', 'image/jpg': 'jpg', 'image/png': 'png' } as const;

export const APPLICATION_FILE_RULES: Record<ApplicationFileField, FileRule> = {
  profilePhoto: {
    label: 'Profile photo',
    maxBytes: 2 * MB,
    mimeTypes: { ...JPG_PNG, 'image/webp': 'webp' },
    allowedText: 'JPG, PNG or WebP',
  },
  passport: {
    label: 'Passport picture',
    maxBytes: 2 * MB,
    mimeTypes: { ...JPG_PNG, ...PDF },
    allowedText: 'JPG, PNG or PDF',
  },
  cv: {
    label: 'Resume',
    maxBytes: 5 * MB,
    mimeTypes: { ...PDF },
    allowedText: 'PDF',
  },
};

export const CONTENT_TYPES: Record<FileKind, string> = {
  pdf: 'application/pdf',
  jpg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
};

const FIELDS = Object.keys(APPLICATION_FILE_RULES) as ApplicationFileField[];

const MAX_UPLOAD_BYTES = Math.max(...FIELDS.map((field) => APPLICATION_FILE_RULES[field].maxBytes));

export const applicationFileFields = FIELDS.map((name) => ({ name, maxCount: 1 }));

export const applicationUploadOptions: MulterOptions = {
  limits: { fileSize: MAX_UPLOAD_BYTES, files: FIELDS.length },
  fileFilter: (_req, file, callback) => {
    const rule = APPLICATION_FILE_RULES[file.fieldname as ApplicationFileField];
    if (!rule) {
      return callback(new BadRequestException(`Unexpected file field "${file.fieldname}"`), false);
    }
    if (!rule.mimeTypes[file.mimetype.toLowerCase()]) {
      return callback(
        new BadRequestException(`${rule.label} must be ${rule.allowedText}`),
        false,
      );
    }
    callback(null, true);
  },
};

function matchesMagic(buffer: Buffer, kind: FileKind): boolean {
  switch (kind) {
    case 'pdf':
      return buffer.subarray(0, 4).toString('latin1') === '%PDF';
    case 'jpg':
      return buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
    case 'png':
      return buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
    case 'webp':
      return (
        buffer.subarray(0, 4).toString('latin1') === 'RIFF' &&
        buffer.subarray(8, 12).toString('latin1') === 'WEBP'
      );
  }
}

export interface ValidatedDocument {
  field: ApplicationFileField;
  buffer: Buffer;
  extension: FileKind;
  contentType: string;
}

export function validateApplicationFiles(
  files: Partial<Record<ApplicationFileField, UploadedDocument[]>> | undefined,
): Record<ApplicationFileField, ValidatedDocument> {
  const result = {} as Record<ApplicationFileField, ValidatedDocument>;

  for (const field of FIELDS) {
    const rule = APPLICATION_FILE_RULES[field];
    const file = files?.[field]?.[0];
    if (!file?.buffer?.length) {
      throw new BadRequestException(`${rule.label} is required`);
    }
    if (file.size > rule.maxBytes) {
      throw new BadRequestException(
        `${rule.label} must be ${rule.maxBytes / MB}MB or smaller`,
      );
    }
    const kind = rule.mimeTypes[file.mimetype.toLowerCase()];
    if (!kind || !matchesMagic(file.buffer, kind)) {
      throw new BadRequestException(`${rule.label} must be a valid ${rule.allowedText} file`);
    }
    result[field] = { field, buffer: file.buffer, extension: kind, contentType: CONTENT_TYPES[kind] };
  }

  return result;
}

export function contentTypeForKey(key: string): string {
  const ext = key.split('.').pop()?.toLowerCase() as FileKind | undefined;
  return (ext && CONTENT_TYPES[ext]) || 'application/octet-stream';
}
