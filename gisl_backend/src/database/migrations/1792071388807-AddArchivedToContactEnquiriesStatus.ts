import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddArchivedToContactEnquiriesStatus1792071388807
  implements MigrationInterface {
  name = 'AddArchivedToContactEnquiriesStatus1792071388807';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TYPE "public"."contact_enquiries_status_enum" ADD VALUE IF NOT EXISTS 'ARCHIVED'
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
  }
}
