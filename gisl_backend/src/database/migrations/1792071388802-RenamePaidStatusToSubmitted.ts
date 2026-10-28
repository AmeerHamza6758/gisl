import { MigrationInterface, QueryRunner } from 'typeorm';

/**
 * A paid application is "submitted", not "paid" (payment state lives in `paymentStatus`).
 * RENAME VALUE rewrites every existing `applications.status` row in place.
 */
export class RenamePaidStatusToSubmitted1792071388802 implements MigrationInterface {
  name = 'RenamePaidStatusToSubmitted1792071388802';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TYPE "public"."applications_status_enum" RENAME VALUE 'paid' TO 'submitted'`,
    );
    await queryRunner.query(
      `UPDATE "application_status_logs" SET "fromStatus" = 'submitted' WHERE "fromStatus" = 'paid'`,
    );
    await queryRunner.query(
      `UPDATE "application_status_logs" SET "toStatus" = 'submitted' WHERE "toStatus" = 'paid'`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `UPDATE "application_status_logs" SET "toStatus" = 'paid' WHERE "toStatus" = 'submitted'`,
    );
    await queryRunner.query(
      `UPDATE "application_status_logs" SET "fromStatus" = 'paid' WHERE "fromStatus" = 'submitted'`,
    );
    await queryRunner.query(
      `ALTER TYPE "public"."applications_status_enum" RENAME VALUE 'submitted' TO 'paid'`,
    );
  }
}
