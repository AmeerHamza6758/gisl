import 'reflect-metadata';
import { config as dotenvConfig } from 'dotenv';
import { DataSource } from 'typeorm';
import { UserEntity } from '../auth/entities/user.entity.js';
import { FaqEntity } from '../faqs/entities/faq.entity.js';

dotenvConfig();

export const AppDataSource = new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  username: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: [UserEntity, FaqEntity],
  migrations: ['src/database/migrations/*.ts'],
  synchronize: false,
  logging: true,
});