import { MigrationInterface, QueryRunner } from 'typeorm';

export class AddForumContribution1792071388808 implements MigrationInterface {
  name = 'AddForumContribution1792071388808';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "public"."applications_contributionareas_enum" AS ENUM ('MODERATING_SESSIONS', 'PANELLIST', 'PRESENTING_PROJECT', 'GROUP_DISCUSSIONS', 'VOLUNTEERING', 'PHOTOGRAPHY', 'VIDEOGRAPHY_MEDIA', 'CONTENT_SOCIAL_MEDIA', 'OTHER')`,
    );
    await queryRunner.query(`
      ALTER TABLE "applications"
        ADD COLUMN "contributionAreas" "public"."applications_contributionareas_enum"[],
        ADD COLUMN "contributionOther" character varying(200)
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      ALTER TABLE "applications"
        DROP COLUMN IF EXISTS "contributionAreas",
        DROP COLUMN IF EXISTS "contributionOther"
    `);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."applications_contributionareas_enum"`);
  }
}
