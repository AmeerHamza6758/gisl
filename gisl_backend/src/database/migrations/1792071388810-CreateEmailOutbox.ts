import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateEmailOutbox1792071388810 implements MigrationInterface {
  name = 'CreateEmailOutbox1792071388810';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      DO $$ BEGIN
        CREATE TYPE "public"."email_outbox_status_enum" AS ENUM ('PENDING', 'SENDING', 'SENT', 'FAILED');
      EXCEPTION WHEN duplicate_object THEN null;
      END $$;
    `);
    await queryRunner.query(`
      CREATE TABLE "email_outbox" (
        "id" SERIAL NOT NULL,
        "template" character varying(100) NOT NULL,
        "to" character varying(254) NOT NULL,
        "data" jsonb NOT NULL,
        "dedupeKey" character varying(200),
        "status" "public"."email_outbox_status_enum" NOT NULL DEFAULT 'PENDING',
        "attempts" integer NOT NULL DEFAULT 0,
        "nextAttemptAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "lockedAt" TIMESTAMP WITH TIME ZONE,
        "lastError" text,
        "providerMessageId" character varying(255),
        "sentAt" TIMESTAMP WITH TIME ZONE,
        "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        CONSTRAINT "PK_email_outbox" PRIMARY KEY ("id")
      )
    `);
    await queryRunner.query(
      `CREATE UNIQUE INDEX "UQ_email_outbox_dedupeKey" ON "email_outbox" ("dedupeKey")`,
    );
    await queryRunner.query(
      `CREATE INDEX "IDX_email_outbox_pending" ON "email_outbox" ("status", "nextAttemptAt")`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "email_outbox"`);
    await queryRunner.query(`DROP TYPE "public"."email_outbox_status_enum"`);
  }
}
