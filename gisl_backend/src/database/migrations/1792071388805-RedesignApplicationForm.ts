import { MigrationInterface, QueryRunner } from 'typeorm';

export class RedesignApplicationForm1792071388805 implements MigrationInterface {
  name = 'RedesignApplicationForm1792071388805';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TYPE "public"."applications_gender_enum" AS ENUM ('MALE', 'FEMALE', 'OTHER', 'PREFER_NOT_TO_SAY')`,
    );
    await queryRunner.query(
      `CREATE TYPE "public"."applications_forummodule_enum" AS ENUM ('CLIMATE_ENERGY_CITIES', 'AI_TECH_INNOVATION', 'BUSINESS_GREEN_ECONOMY', 'YOUTH_LEADERSHIP_COOPERATION')`,
    );

    await queryRunner.query(`
      ALTER TABLE "applications"
        ADD COLUMN "firstName" character varying(60),
        ADD COLUMN "lastName" character varying(60),
        ADD COLUMN "nationalityCode" character varying(2),
        ADD COLUMN "gender" "public"."applications_gender_enum",
        ADD COLUMN "profilePhotoKey" character varying(1024),
        ADD COLUMN "passportKey" character varying(1024),
        ADD COLUMN "professionalIntro" text,
        ADD COLUMN "contributionPlan" text,
        ADD COLUMN "forumModule" "public"."applications_forummodule_enum"
    `);

    await queryRunner.query(`
      UPDATE "applications"
      SET "firstName" = LEFT(split_part(trim("fullName"), ' ', 1), 60),
          "lastName"  = LEFT(trim(substr(trim("fullName"), length(split_part(trim("fullName"), ' ', 1)) + 1)), 60)
    `);

    await queryRunner.query(`
      ALTER TABLE "applications"
        DROP COLUMN IF EXISTS "educationOrJob",
        DROP COLUMN IF EXISTS "organization",
        DROP COLUMN IF EXISTS "motivation",
        DROP COLUMN IF EXISTS "referralSource"
    `);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."applications_referralsource_enum"`);

    await queryRunner.query(
      `ALTER TABLE "event_packages" ADD COLUMN "requiresQuestions" boolean NOT NULL DEFAULT false`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "event_packages" DROP COLUMN IF EXISTS "requiresQuestions"`);

    await queryRunner.query(
      `CREATE TYPE "public"."applications_referralsource_enum" AS ENUM ('SOCIAL_MEDIA', 'UNIVERSITY', 'PEER_REFERRAL', 'ONLINE_SEARCH', 'NEWSLETTER', 'PARTNER_ORGANIZATION', 'OTHER')`,
    );
    await queryRunner.query(`
      ALTER TABLE "applications"
        ADD COLUMN "educationOrJob" character varying(150) NOT NULL DEFAULT '',
        ADD COLUMN "organization" character varying(200) NOT NULL DEFAULT '',
        ADD COLUMN "motivation" text NOT NULL DEFAULT '',
        ADD COLUMN "referralSource" "public"."applications_referralsource_enum" NOT NULL DEFAULT 'OTHER'
    `);

    await queryRunner.query(`
      ALTER TABLE "applications"
        DROP COLUMN IF EXISTS "firstName",
        DROP COLUMN IF EXISTS "lastName",
        DROP COLUMN IF EXISTS "nationalityCode",
        DROP COLUMN IF EXISTS "gender",
        DROP COLUMN IF EXISTS "profilePhotoKey",
        DROP COLUMN IF EXISTS "passportKey",
        DROP COLUMN IF EXISTS "professionalIntro",
        DROP COLUMN IF EXISTS "contributionPlan",
        DROP COLUMN IF EXISTS "forumModule"
    `);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."applications_forummodule_enum"`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."applications_gender_enum"`);
  }
}
