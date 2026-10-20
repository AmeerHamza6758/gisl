import { AppDataSource } from '../data-source.js';
import { seedAdmin } from './admin.seed.js';

async function main() {
  await AppDataSource.initialize();

  try {
    await seedAdmin(AppDataSource);
  } finally {
    await AppDataSource.destroy();
  }
}

main().catch((error) => {
  console.error('Seeding failed:', error);
  process.exitCode = 1;
});