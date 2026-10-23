import { BadRequestException } from '@nestjs/common';
import type { MulterOptions } from '@nestjs/platform-express/multer/interfaces/multer-options.interface.js';
// Loads the `Express.Multer` type augmentation (tsconfig limits global `types`)
import type {} from 'multer';

export type CvFile = Express.Multer.File;

const MB = 1024 * 1024;
export const CV_MAX_SIZE_BYTES = 10 * MB;
const PDF_MAGIC = Buffer.from('%PDF');

/** Multer options for the `cv` field: memory storage, PDF only, size-capped */
export const cvUploadOptions: MulterOptions = {
  limits: { fileSize: CV_MAX_SIZE_BYTES, files: 1 },
  fileFilter: (_req, file, callback) => {
    if (file.mimetype !== 'application/pdf') {
      return callback(new BadRequestException('CV must be a PDF file'), false);
    }
    callback(null, true);
  },
};

/** The MIME type is client-supplied, so also check the file really is a PDF */
export function assertValidCv(file: CvFile | undefined): CvFile {
  if (!file) {
    throw new BadRequestException('Please upload your CV (PDF)');
  }
  if (!file.buffer?.subarray(0, PDF_MAGIC.length).equals(PDF_MAGIC)) {
    throw new BadRequestException('CV must be a valid PDF file');
  }
  return file;
}
