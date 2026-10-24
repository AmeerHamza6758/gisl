import { MigrationInterface, QueryRunner } from 'typeorm';

export class RemoveShortNameAddTotalSeatsToPackages1792071388806 implements MigrationInterface {
  name = 'RemoveShortNameAddTotalSeatsToPackages1792071388806';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "event_packages" DROP COLUMN IF EXISTS "shortName"`);
    await queryRunner.query(`ALTER TABLE "event_packages" ADD COLUMN IF NOT EXISTS "totalSeats" integer`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "event_packages" DROP COLUMN IF EXISTS "totalSeats"`);
    await queryRunner.query(
      `ALTER TABLE "event_packages" ADD "shortName" character varying(100) NOT NULL DEFAULT ''`,
    );
  }
}
