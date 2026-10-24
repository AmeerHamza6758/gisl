import { MigrationInterface, QueryRunner } from 'typeorm';

const createEnum = (name: string, values: string[]) => `
  DO $$ BEGIN
    CREATE TYPE "public"."${name}" AS ENUM (${values.map((v) => `'${v}'`).join(', ')});
  EXCEPTION WHEN duplicate_object THEN null;
  END $$;
`;

export class CreateContactEnquiriesTable1792071388804
  implements MigrationInterface
{
  name = 'CreateContactEnquiriesTable1792071388804';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      createEnum('contact_enquiries_reason_enum', [
        'GENERAL',
        'PROGRAMME_APPLICATION',
        'PARTNERSHIP',
        'PRESS',
        'AMBASSADOR_PROGRAMME',
      ]),
    );
    await queryRunner.query(
      createEnum('contact_enquiries_status_enum', [
        'NEW',
        'IN_PROGRESS',
        'RESOLVED',
      ]),
    );
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "contact_enquiries" (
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
      CREATE INDEX IF NOT EXISTS "IDX_contact_enquiries_status" ON "contact_enquiries" ("status")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS "public"."IDX_contact_enquiries_status"`);
    await queryRunner.query(`DROP TABLE IF EXISTS "contact_enquiries"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."contact_enquiries_status_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."contact_enquiries_reason_enum"`);
  }
}
