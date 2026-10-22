import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateContactEnquiriesTable1792071388804
  implements MigrationInterface
{
  name = 'CreateContactEnquiriesTable1792071388804';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TYPE "public"."contact_enquiries_reason_enum" AS ENUM (
        'GENERAL', 'PROGRAMME_APPLICATION', 'PARTNERSHIP', 'PRESS', 'AMBASSADOR_PROGRAMME'
      )
    `);
    await queryRunner.query(`
      CREATE TYPE "public"."contact_enquiries_status_enum" AS ENUM (
        'NEW', 'IN_PROGRESS', 'RESOLVED'
      )
    `);
    await queryRunner.query(`
      CREATE TABLE "contact_enquiries" (
        "id" SERIAL NOT NULL,
        "fullName" character varying(120) NOT NULL,
        "email" character varying(254) NOT NULL,
        "countryCode" character varying(2) NOT NULL,
        "reason" "public"."contact_enquiries_reason_enum" NOT NULL DEFAULT 'GENERAL',
        "message" text NOT NULL,
        "status" "public"."contact_enquiries_status_enum" NOT NULL DEFAULT 'NEW',
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_contact_enquiries_id" PRIMARY KEY ("id")
      )
    `);
    await queryRunner.query(`
      CREATE INDEX "IDX_contact_enquiries_status" ON "contact_enquiries" ("status")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "public"."IDX_contact_enquiries_status"`);
    await queryRunner.query(`DROP TABLE "contact_enquiries"`);
    await queryRunner.query(`DROP TYPE "public"."contact_enquiries_status_enum"`);
    await queryRunner.query(`DROP TYPE "public"."contact_enquiries_reason_enum"`);
  }
}
