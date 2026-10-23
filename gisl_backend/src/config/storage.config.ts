import { registerAs } from '@nestjs/config';

export default registerAs('storage', () => ({
  /** Private folder for uploaded files (CVs). Never serve it statically. */
  localDir: process.env.STORAGE_LOCAL_DIR || 'storage',
}));
