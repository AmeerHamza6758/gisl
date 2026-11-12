import { MigrationInterface, QueryRunner } from 'typeorm';

export class RemoveIsFeaturedFromEventPackages1792071388807 implements MigrationInterface {
  name = 'RemoveIsFeaturedFromEventPackages1792071388807';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "event_packages" DROP COLUMN IF EXISTS "isFeatured"`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "event_packages" ADD COLUMN "isFeatured" boolean NOT NULL DEFAULT false`,
    );
  }
}
