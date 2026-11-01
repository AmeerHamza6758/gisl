import { MigrationInterface, QueryRunner } from 'typeorm';

export class RemoveNoticeFromEventPackages1792071388804 implements MigrationInterface {
  name = 'RemoveNoticeFromEventPackages1792071388804';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "event_packages" DROP COLUMN IF EXISTS "notice"`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "event_packages" ADD COLUMN "notice" text`);
  }
}
