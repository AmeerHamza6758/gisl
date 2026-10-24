import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateEventsTable1792071388808 implements MigrationInterface {
  name = 'CreateEventsTable1792071388808';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DO $$ BEGIN
        CREATE TYPE "public"."events_status_enum" AS ENUM ('DRAFT', 'PUBLISHED', 'CLOSED');
      EXCEPTION WHEN duplicate_object THEN null;
      END $$;
    `);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "events" (
        "id" SERIAL NOT NULL,
        "name" character varying(200) NOT NULL,
        "shortName" character varying(50) NOT NULL,
        "slug" character varying(100) NOT NULL,
        "description" text NOT NULL,
        "logoUrl" character varying(500),
        "status" "public"."events_status_enum" NOT NULL DEFAULT 'DRAFT',
        "isActive" boolean NOT NULL DEFAULT true,
        "isFeatured" boolean NOT NULL DEFAULT false,
        "hostCountry" character varying(100) NOT NULL,
        "hostCity" character varying(100) NOT NULL,
        "startDate" date NOT NULL,
        "endDate" date NOT NULL,
        "applicationDeadline" TIMESTAMP WITH TIME ZONE NOT NULL,
        "resultsNotice" character varying(255),
        "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "deletedAt" TIMESTAMP WITH TIME ZONE,
        CONSTRAINT "PK_events_id" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_events_slug" UNIQUE ("slug")
      )
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_events_status" ON "events" ("status")
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_events_slug" ON "events" ("slug")
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "events"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."events_status_enum"`);
  }
}
