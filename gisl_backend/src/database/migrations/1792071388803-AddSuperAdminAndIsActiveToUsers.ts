import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddSuperAdminAndIsActiveToUsers1792071388803 implements MigrationInterface {
  name = 'AddSuperAdminAndIsActiveToUsers1792071388803';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TYPE "public"."users_role_enum" ADD VALUE IF NOT EXISTS 'SUPER_ADMIN';
    `);

    await queryRunner.query(`
      ALTER TABLE "users" ADD COLUMN IF NOT EXISTS "isActive" boolean NOT NULL DEFAULT true;
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "users" DROP COLUMN IF EXISTS "isActive";
    `);
  }
}
