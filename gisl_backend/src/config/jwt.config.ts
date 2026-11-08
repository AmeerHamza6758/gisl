import { registerAs } from '@nestjs/config';

const MIN_PRODUCTION_SECRET_LENGTH = 32;

function requireSecret(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} is not set — add it to your .env file`);
  }
  if (process.env.NODE_ENV === 'production' && value.length < MIN_PRODUCTION_SECRET_LENGTH) {
    throw new Error(
      `${name} must be at least ${MIN_PRODUCTION_SECRET_LENGTH} characters in production ` +
        `(generate one with: node -e "console.log(require('crypto').randomBytes(48).toString('hex'))")`,
    );
  }
  return value;
}

export default registerAs('jwt', () => {
  const secret = requireSecret('JWT_SECRET');
  const refreshSecret = requireSecret('JWT_REFRESH_SECRET');
  if (secret === refreshSecret) {
    throw new Error('JWT_SECRET and JWT_REFRESH_SECRET must be different');
  }
  return {
    secret,
    expiresIn: process.env.JWT_EXPIRES_IN || '1d',
    refreshSecret,
    refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  };
});
