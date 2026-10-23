import { DataSource } from 'typeorm';
import { AppDataSource } from '../data-source.js';
import { seedAdmin } from './admin.seed.js';
import { seedPackages } from './packages.seed.js';

/** Usage: `tsx src/database/seeds/run.seed.ts [admin|packages]` (default: admin) */
const SEEDS: Record<string, (dataSource: DataSource) => Promise<void>> = {
  admin: seedAdmin,
  packages: seedPackages,
};

async function main() {
  const name = process.argv[2] ?? 'admin';
  const seed = SEEDS[name];
  if (!seed) {
    throw new Error(`Unknown seed "${name}". Available: ${Object.keys(SEEDS).join(', ')}`);
  }

  await AppDataSource.initialize();
  try {
    await seed(AppDataSource);
  } finally {
    await AppDataSource.destroy();
  }
}

main().catch((error) => {
  console.error('Seeding failed:', error);
  process.exitCode = 1;
});
