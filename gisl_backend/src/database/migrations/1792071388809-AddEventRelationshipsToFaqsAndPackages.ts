import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddEventRelationshipsToFaqsAndPackages1792071388809
  implements MigrationInterface {
  name = 'AddEventRelationshipsToFaqsAndPackages1792071388809';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "faqs"
      ADD COLUMN IF NOT EXISTS "category" character varying(100) NOT NULL DEFAULT 'GENERAL',
      ADD COLUMN IF NOT EXISTS "eventSlug" character varying(100),
      ADD COLUMN IF NOT EXISTS "eventId" integer;
    `);

    await queryRunner.query(`
      DO $$ BEGIN
        ALTER TABLE "faqs"
        ADD CONSTRAINT "FK_faqs_event"
        FOREIGN KEY ("eventId") REFERENCES "events"("id") ON DELETE CASCADE;
      EXCEPTION WHEN duplicate_object THEN null;
      END $$;
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_faqs_category" ON "faqs" ("category");
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_faqs_eventSlug" ON "faqs" ("eventSlug");
    `);
    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_faqs_eventId" ON "faqs" ("eventId");
    `);

    await queryRunner.query(`
      ALTER TABLE "event_packages"
      ADD COLUMN IF NOT EXISTS "eventId" integer,
      ADD COLUMN IF NOT EXISTS "deletedAt" TIMESTAMP;
    `);

    await queryRunner.query(`
      ALTER TABLE "events"
      ADD COLUMN IF NOT EXISTS "deletedAt" TIMESTAMP WITH TIME ZONE;
    `);

    await queryRunner.query(`
      DO $$ BEGIN
        ALTER TABLE "event_packages"
        ADD CONSTRAINT "FK_event_packages_event"
        FOREIGN KEY ("eventId") REFERENCES "events"("id") ON DELETE CASCADE;
      EXCEPTION WHEN duplicate_object THEN null;
      END $$;
    `);

    await queryRunner.query(`
      CREATE INDEX IF NOT EXISTS "IDX_event_packages_eventId" ON "event_packages" ("eventId");
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX IF EXISTS "IDX_event_packages_eventId"`);
    await queryRunner.query(`ALTER TABLE "event_packages" DROP CONSTRAINT IF EXISTS "FK_event_packages_event"`);
    await queryRunner.query(`ALTER TABLE "event_packages" DROP COLUMN IF EXISTS "eventId"`);

    await queryRunner.query(`DROP INDEX IF EXISTS "IDX_faqs_eventId"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "IDX_faqs_eventSlug"`);
    await queryRunner.query(`DROP INDEX IF EXISTS "IDX_faqs_category"`);
    await queryRunner.query(`ALTER TABLE "faqs" DROP CONSTRAINT IF EXISTS "FK_faqs_event"`);
    await queryRunner.query(`ALTER TABLE "faqs" DROP COLUMN IF EXISTS "eventId"`);
    await queryRunner.query(`ALTER TABLE "faqs" DROP COLUMN IF EXISTS "eventSlug"`);
    await queryRunner.query(`ALTER TABLE "faqs" DROP COLUMN IF EXISTS "category"`);
  }
}
