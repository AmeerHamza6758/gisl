import { registerAs } from '@nestjs/config';

export default registerAs('storage', () => ({
  /** Private folder for uploaded files (CVs). Never serve it statically. */
  localDir: process.env.STORAGE_LOCAL_DIR || 'storage',
  /** Public upload directory for logos and media */
  uploadDir: process.env.STORAGE_UPLOAD_DIR || 'uploads',
  /** Max upload file size in bytes (default 15MB) */
  maxFileSize: parseInt(process.env.STORAGE_MAX_FILE_SIZE || '15728640', 10),
  /** Max files in multipart request */
  maxFiles: parseInt(process.env.STORAGE_MAX_FILES || '10', 10),
}));
