import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddCvUrlToApplications1792071388811 implements MigrationInterface {
  name = 'AddCvUrlToApplications1792071388811';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE "applications" ADD COLUMN IF NOT EXISTS "cvUrl" character varying(1024)`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "applications" DROP COLUMN IF EXISTS "cvUrl"`);
  }
}
