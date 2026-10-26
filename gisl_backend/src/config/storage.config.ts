import { registerAs } from '@nestjs/config';

export interface S3Settings {
  region: string;
  bucket: string;
  accessKeyId: string;
  secretAccessKey: string;
}

export default registerAs('storage', () => ({
  maxFileSize: parseInt(process.env.STORAGE_MAX_FILE_SIZE || '15728640', 10),
  maxFiles: parseInt(process.env.STORAGE_MAX_FILES || '10', 10),
  s3: {
    region: process.env.AWS_REGION || '',
    bucket: process.env.AWS_S3_BUCKET || '',
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || '',
  } satisfies S3Settings,
}));
