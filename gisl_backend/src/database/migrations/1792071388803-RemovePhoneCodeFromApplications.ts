import { MigrationInterface, QueryRunner } from 'typeorm';

export class RemovePhoneCodeFromApplications1792071388803 implements MigrationInterface {
  name = 'RemovePhoneCodeFromApplications1792071388803';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "applications" DROP COLUMN IF EXISTS "phoneCode"`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "applications" ADD COLUMN "phoneCode" character varying(6)`);
  }
}
