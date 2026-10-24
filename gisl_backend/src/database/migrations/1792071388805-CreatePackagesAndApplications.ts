import { MigrationInterface, QueryRunner } from 'typeorm';

/** Creates an enum type only if it doesn't exist yet (same pattern as 1792071388801) */
const createEnum = (name: string, values: string[]) => `
  DO $$ BEGIN
    CREATE TYPE "public"."${name}" AS ENUM (${values.map((v) => `'${v}'`).join(', ')});
  EXCEPTION WHEN duplicate_object THEN null;
  END $$;
`;

export class CreatePackagesAndApplications1792071388805 implements MigrationInterface {
  name = 'CreatePackagesAndApplications1792071388805';

  public async up(queryRunner: QueryRunner): Promise<void> {
    /* ---------- event_packages ---------- */
    await queryRunner.query(
      createEnum('event_packages_icontype_enum', ['AWARD', 'TICKET', 'PRESENTATION', 'MAIL']),
    );
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "event_packages" (
        "id" SERIAL NOT NULL,
        "eventSlug" character varying(100) NOT NULL,
        "slug" character varying(100) NOT NULL,
        "name" character varying(200) NOT NULL,
        "shortName" character varying(100) NOT NULL,
        "badge" character varying(100) NOT NULL,
        "subBadge" character varying(100),
        "price" integer NOT NULL,
        "currency" character(3) NOT NULL DEFAULT 'USD',
        "priceNote" character varying(150),
        "notice" text,
        "features" text array NOT NULL DEFAULT '{}',
        "iconType" "public"."event_packages_icontype_enum" NOT NULL DEFAULT 'TICKET',
        "isFeatured" boolean NOT NULL DEFAULT false,
        "order" integer NOT NULL DEFAULT 0,
        "isActive" boolean NOT NULL DEFAULT true,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_event_packages" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_event_packages_event_slug" UNIQUE ("eventSlug", "slug")
      )
    `);
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "IDX_event_packages_eventSlug" ON "event_packages" ("eventSlug")`,
    );

    /* ---------- applications ---------- */
    await queryRunner.query(
      createEnum('applications_referralsource_enum', [
        'SOCIAL_MEDIA',
        'UNIVERSITY',
        'PEER_REFERRAL',
        'ONLINE_SEARCH',
        'NEWSLETTER',
        'PARTNER_ORGANIZATION',
        'OTHER',
      ]),
    );
    await queryRunner.query(
      createEnum('applications_paymentstatus_enum', ['UNPAID', 'PAID', 'FAILED', 'REFUNDED']),
    );
    await queryRunner.query(
      createEnum('applications_status_enum', [
        'PENDING_PAYMENT',
        'SUBMITTED',
        'ACCEPTED',
        'REJECTED',
      ]),
    );
    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "applications" (
        "id" SERIAL NOT NULL,
        "reference" character varying(40) NOT NULL,
        "eventSlug" character varying(100) NOT NULL,
        "packageId" integer NOT NULL,
        "fullName" character varying(120) NOT NULL,
        "email" character varying(254) NOT NULL,
        "phoneCode" character varying(6) NOT NULL,
        "phoneNumber" character varying(20) NOT NULL,
        "countryCode" character varying(2) NOT NULL,
        "dateOfBirth" date NOT NULL,
        "educationOrJob" character varying(150) NOT NULL,
        "organization" character varying(200) NOT NULL,
        "motivation" text NOT NULL,
        "referralSource" "public"."applications_referralsource_enum" NOT NULL,
        "cvKey" character varying(255) NOT NULL,
        "cvOriginalName" character varying(255) NOT NULL,
        "privacyAcceptedAt" TIMESTAMP WITH TIME ZONE NOT NULL,
        "amount" integer NOT NULL,
        "currency" character(3) NOT NULL,
        "paymentStatus" "public"."applications_paymentstatus_enum" NOT NULL DEFAULT 'UNPAID',
        "stripePaymentIntentId" character varying(255),
        "paidAt" TIMESTAMP WITH TIME ZONE,
        "status" "public"."applications_status_enum" NOT NULL DEFAULT 'PENDING_PAYMENT',
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_applications" PRIMARY KEY ("id"),
        CONSTRAINT "FK_applications_package" FOREIGN KEY ("packageId")
          REFERENCES "event_packages"("id") ON DELETE RESTRICT ON UPDATE NO ACTION
      )
    `);
    await queryRunner.query(
      `CREATE UNIQUE INDEX IF NOT EXISTS "UQ_applications_reference" ON "applications" ("reference")`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX IF NOT EXISTS "UQ_applications_stripePaymentIntentId" ON "applications" ("stripePaymentIntentId")`,
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "IDX_applications_event_email" ON "applications" ("eventSlug", "email")`,
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "IDX_applications_status" ON "applications" ("status")`,
    );
    // One paid application per email per event
    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "UQ_applications_paid_event_email" ON "applications" ("eventSlug", "email")
      WHERE "paymentStatus" = 'PAID'
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "applications"`);
    await queryRunner.query(`DROP TYPE "public"."applications_status_enum"`);
    await queryRunner.query(`DROP TYPE "public"."applications_paymentstatus_enum"`);
    await queryRunner.query(`DROP TYPE "public"."applications_referralsource_enum"`);
    await queryRunner.query(`DROP TABLE "event_packages"`);
    await queryRunner.query(`DROP TYPE "public"."event_packages_icontype_enum"`);
  }
}
