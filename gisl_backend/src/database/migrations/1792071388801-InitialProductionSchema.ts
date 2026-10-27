import { MigrationInterface, QueryRunner } from 'typeorm';

const createEnum = (name: string, values: string[]) => `
  DO $$ BEGIN
    CREATE TYPE "public"."${name}" AS ENUM (${values.map((v) => `'${v}'`).join(', ')});
  EXCEPTION WHEN duplicate_object THEN null;
  END $$;
`;

export class InitialProductionSchema1792071388801 implements MigrationInterface {
  name = 'InitialProductionSchema1792071388801';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(createEnum('users_role_enum', ['SUPER_ADMIN', 'ADMIN']));
    await queryRunner.query(createEnum('events_status_enum', ['DRAFT', 'PUBLISHED', 'CLOSED']));
    await queryRunner.query(
      createEnum('event_packages_icontype_enum', ['AWARD', 'TICKET', 'PRESENTATION', 'MAIL']),
    );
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
      createEnum('contact_enquiries_status_enum', ['NEW', 'IN_PROGRESS', 'RESOLVED', 'ARCHIVED']),
    );
    await queryRunner.query(
      createEnum('email_outbox_status_enum', ['PENDING', 'SENDING', 'SENT', 'FAILED']),
    );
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
      createEnum('applications_paymentstatus_enum', [
        'pending',
        'succeeded',
        'failed',
        'refunded',
        'partially_refunded',
      ]),
    );
    await queryRunner.query(
      createEnum('applications_status_enum', [
        'pending_payment',
        'paid',
        'under_review',
        'approved',
        'rejected',
        'expired',
        'cancelled',
        'refunded',
      ]),
    );
    await queryRunner.query(
      createEnum('payments_status_enum', [
        'pending',
        'succeeded',
        'failed',
        'refunded',
        'partially_refunded',
      ]),
    );
    await queryRunner.query(
      createEnum('application_status_logs_actortype_enum', [
        'system',
        'admin',
        'applicant',
        'stripe',
      ]),
    );
    await queryRunner.query(
      createEnum('refunds_status_enum', [
        'requested',
        'approved',
        'rejected',
        'processing',
        'completed',
        'failed',
      ]),
    );
    await queryRunner.query(
      createEnum('refunds_requestedbytype_enum', ['applicant', 'admin']),
    );

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "users" (
        "id" SERIAL NOT NULL,
        "name" character varying NOT NULL,
        "email" character varying NOT NULL,
        "password" character varying NOT NULL,
        "role" "public"."users_role_enum" NOT NULL DEFAULT 'ADMIN',
        "isActive" boolean NOT NULL DEFAULT true,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_users" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_users_email" UNIQUE ("email")
      )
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
        "createdById" integer,
        "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "deletedAt" TIMESTAMP WITH TIME ZONE,
        CONSTRAINT "PK_events_id" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_events_slug" UNIQUE ("slug"),
        CONSTRAINT "FK_events_created_by" FOREIGN KEY ("createdById")
          REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE NO ACTION
      )
    `);
    await queryRunner.query(`CREATE INDEX IF NOT EXISTS "IDX_events_status" ON "events" ("status")`);
    await queryRunner.query(`CREATE UNIQUE INDEX IF NOT EXISTS "IDX_events_slug" ON "events" ("slug")`);

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "event_packages" (
        "id" SERIAL NOT NULL,
        "eventSlug" character varying(100) NOT NULL,
        "eventId" integer,
        "slug" character varying(100) NOT NULL,
        "name" character varying(200) NOT NULL,
        "badge" character varying(100) NOT NULL,
        "subBadge" character varying(100),
        "totalSeats" integer,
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
        "deletedAt" TIMESTAMP,
        CONSTRAINT "PK_event_packages" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_event_packages_event_slug" UNIQUE ("eventSlug", "slug"),
        CONSTRAINT "FK_event_packages_event" FOREIGN KEY ("eventId")
          REFERENCES "events"("id") ON DELETE CASCADE ON UPDATE NO ACTION
      )
    `);
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "IDX_event_packages_eventSlug" ON "event_packages" ("eventSlug")`,
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "IDX_event_packages_eventId" ON "event_packages" ("eventId")`,
    );

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "faqs" (
        "id" SERIAL NOT NULL,
        "question" character varying(500) NOT NULL,
        "answer" text NOT NULL,
        "category" character varying(100) NOT NULL DEFAULT 'GENERAL',
        "eventId" integer,
        "order" integer NOT NULL DEFAULT 0,
        "isActive" boolean NOT NULL DEFAULT true,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_faqs" PRIMARY KEY ("id"),
        CONSTRAINT "FK_faqs_event" FOREIGN KEY ("eventId")
          REFERENCES "events"("id") ON DELETE CASCADE ON UPDATE NO ACTION
      )
    `);
    await queryRunner.query(`CREATE INDEX IF NOT EXISTS "IDX_faqs_category" ON "faqs" ("category")`);
    await queryRunner.query(`CREATE INDEX IF NOT EXISTS "IDX_faqs_eventId" ON "faqs" ("eventId")`);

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
        CONSTRAINT "PK_contact_enquiries" PRIMARY KEY ("id")
      )
    `);
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "IDX_contact_enquiries_status" ON "contact_enquiries" ("status")`,
    );

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "email_outbox" (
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
        CONSTRAINT "PK_email_outbox" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_email_outbox_dedupeKey" UNIQUE ("dedupeKey")
      )
    `);
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "IDX_email_outbox_pending" ON "email_outbox" ("status", "nextAttemptAt")`,
    );

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "email_logs" (
        "id" SERIAL NOT NULL,
        "to" character varying(254) NOT NULL,
        "subject" character varying(500) NOT NULL,
        "template" character varying(100),
        "status" character varying(50) NOT NULL,
        "errorMessage" text,
        "providerMessageId" character varying(255),
        "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        CONSTRAINT "PK_email_logs_id" PRIMARY KEY ("id")
      )
    `);
    await queryRunner.query(`CREATE INDEX IF NOT EXISTS "IDX_email_logs_to" ON "email_logs" ("to")`);
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "IDX_email_logs_status" ON "email_logs" ("status")`,
    );

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "applicants" (
        "id" SERIAL NOT NULL,
        "email" character varying(254) NOT NULL,
        "stripeCustomerId" character varying(255),
        "fullName" character varying(120),
        "phoneNumber" character varying(25),
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_applicants_id" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_applicants_email" UNIQUE ("email"),
        CONSTRAINT "UQ_applicants_stripe_customer_id" UNIQUE ("stripeCustomerId")
      )
    `);
    await queryRunner.query(
      `CREATE UNIQUE INDEX IF NOT EXISTS "IDX_applicants_email" ON "applicants" ("email")`,
    );
    await queryRunner.query(
      `CREATE UNIQUE INDEX IF NOT EXISTS "IDX_applicants_stripe_customer_id" ON "applicants" ("stripeCustomerId")`,
    );

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "applications" (
        "id" SERIAL NOT NULL,
        "reference" character varying(40) NOT NULL,
        "applicantId" integer NOT NULL,
        "eventId" integer NOT NULL,
        "packageId" integer NOT NULL,
        "fullName" character varying(120) NOT NULL,
        "email" character varying(254) NOT NULL,
        "phoneCode" character varying(6),
        "phoneNumber" character varying(25) NOT NULL,
        "countryCode" character varying(2) NOT NULL,
        "dateOfBirth" date NOT NULL,
        "educationOrJob" character varying(150) NOT NULL,
        "organization" character varying(200) NOT NULL,
        "motivation" text NOT NULL,
        "referralSource" "public"."applications_referralsource_enum" NOT NULL DEFAULT 'OTHER',
        "resumeLink" character varying(1024),
        "consents" boolean NOT NULL DEFAULT false,
        "priceMinorAtApply" integer NOT NULL,
        "currency" character(3) NOT NULL DEFAULT 'USD',
        "stripePaymentIntentId" character varying(255),
        "stripeSessionId" character varying(255),
        "paidAt" TIMESTAMP WITH TIME ZONE,
        "paymentStatus" "public"."applications_paymentstatus_enum" NOT NULL DEFAULT 'pending',
        "status" "public"."applications_status_enum" NOT NULL DEFAULT 'pending_payment',
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_applications" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_applications_reference" UNIQUE ("reference"),
        CONSTRAINT "UQ_applications_stripePaymentIntentId" UNIQUE ("stripePaymentIntentId"),
        CONSTRAINT "FK_applications_applicant" FOREIGN KEY ("applicantId")
          REFERENCES "applicants"("id") ON DELETE RESTRICT ON UPDATE NO ACTION,
        CONSTRAINT "FK_applications_event" FOREIGN KEY ("eventId")
          REFERENCES "events"("id") ON DELETE RESTRICT ON UPDATE NO ACTION,
        CONSTRAINT "FK_applications_package" FOREIGN KEY ("packageId")
          REFERENCES "event_packages"("id") ON DELETE RESTRICT ON UPDATE NO ACTION
      )
    `);
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "IDX_applications_applicant_id" ON "applications" ("applicantId")`,
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "IDX_applications_event_id" ON "applications" ("eventId")`,
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "IDX_applications_package_id" ON "applications" ("packageId")`,
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "IDX_applications_event_email" ON "applications" ("eventId", "email")`,
    );
    await queryRunner.query(`
      CREATE UNIQUE INDEX IF NOT EXISTS "UQ_applications_paid_event_email" ON "applications" ("eventId", "email")
      WHERE "status" NOT IN ('pending_payment', 'expired', 'cancelled', 'refunded')
    `);
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "IDX_applications_payment_status" ON "applications" ("paymentStatus")`,
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "IDX_applications_status" ON "applications" ("status")`,
    );

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "application_status_logs" (
        "id" SERIAL NOT NULL,
        "applicationId" integer NOT NULL,
        "fromStatus" character varying(50),
        "toStatus" character varying(50) NOT NULL,
        "actorType" "public"."application_status_logs_actortype_enum" NOT NULL DEFAULT 'system',
        "actorAdminId" integer,
        "note" text,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_application_status_logs_id" PRIMARY KEY ("id"),
        CONSTRAINT "FK_status_logs_application" FOREIGN KEY ("applicationId")
          REFERENCES "applications"("id") ON DELETE CASCADE ON UPDATE NO ACTION,
        CONSTRAINT "FK_status_logs_actor_admin" FOREIGN KEY ("actorAdminId")
          REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE NO ACTION
      )
    `);
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "IDX_status_logs_application_id" ON "application_status_logs" ("applicationId")`,
    );

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "payments" (
        "id" SERIAL NOT NULL,
        "applicationId" integer NOT NULL,
        "stripeSessionId" character varying(255),
        "stripePaymentIntentId" character varying(255),
        "amountMinor" integer NOT NULL,
        "currency" character(3) NOT NULL DEFAULT 'USD',
        "status" "public"."payments_status_enum" NOT NULL DEFAULT 'pending',
        "receiptUrl" character varying(500),
        "errorMessage" text,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_payments_id" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_payments_stripe_payment_intent_id" UNIQUE ("stripePaymentIntentId"),
        CONSTRAINT "FK_payments_application" FOREIGN KEY ("applicationId")
          REFERENCES "applications"("id") ON DELETE RESTRICT ON UPDATE NO ACTION
      )
    `);
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "IDX_payments_application_id" ON "payments" ("applicationId")`,
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "IDX_payments_stripe_session_id" ON "payments" ("stripeSessionId")`,
    );
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "IDX_payments_status" ON "payments" ("status")`,
    );

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "refunds" (
        "id" SERIAL NOT NULL,
        "paymentId" integer NOT NULL,
        "amountMinor" integer NOT NULL,
        "reason" text NOT NULL,
        "status" "public"."refunds_status_enum" NOT NULL DEFAULT 'requested',
        "requestedByType" "public"."refunds_requestedbytype_enum" NOT NULL DEFAULT 'admin',
        "requestedByAdminId" integer,
        "approvedById" integer,
        "stripeRefundId" character varying(255),
        "requestedAt" TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
        "processedAt" TIMESTAMP WITH TIME ZONE,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_refunds_id" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_refunds_stripe_refund_id" UNIQUE ("stripeRefundId"),
        CONSTRAINT "FK_refunds_payment" FOREIGN KEY ("paymentId")
          REFERENCES "payments"("id") ON DELETE RESTRICT ON UPDATE NO ACTION,
        CONSTRAINT "FK_refunds_requested_by_admin" FOREIGN KEY ("requestedByAdminId")
          REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE NO ACTION,
        CONSTRAINT "FK_refunds_approved_by_admin" FOREIGN KEY ("approvedById")
          REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE NO ACTION
      )
    `);
    await queryRunner.query(
      `CREATE INDEX IF NOT EXISTS "IDX_refunds_payment_id" ON "refunds" ("paymentId")`,
    );

    await queryRunner.query(`
      CREATE TABLE IF NOT EXISTS "stripe_webhook_events" (
        "id" SERIAL NOT NULL,
        "stripeEventId" character varying(255) NOT NULL,
        "type" character varying(100) NOT NULL,
        "status" character varying(50) NOT NULL DEFAULT 'processed',
        "payload" jsonb,
        "processedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_stripe_webhook_events_id" PRIMARY KEY ("id"),
        CONSTRAINT "UQ_stripe_webhook_events_stripe_event_id" UNIQUE ("stripeEventId")
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE IF EXISTS "stripe_webhook_events" CASCADE`);
    await queryRunner.query(`DROP TABLE IF EXISTS "refunds" CASCADE`);
    await queryRunner.query(`DROP TABLE IF EXISTS "payments" CASCADE`);
    await queryRunner.query(`DROP TABLE IF EXISTS "application_status_logs" CASCADE`);
    await queryRunner.query(`DROP TABLE IF EXISTS "applications" CASCADE`);
    await queryRunner.query(`DROP TABLE IF EXISTS "applicants" CASCADE`);
    await queryRunner.query(`DROP TABLE IF EXISTS "email_logs" CASCADE`);
    await queryRunner.query(`DROP TABLE IF EXISTS "email_outbox" CASCADE`);
    await queryRunner.query(`DROP TABLE IF EXISTS "contact_enquiries" CASCADE`);
    await queryRunner.query(`DROP TABLE IF EXISTS "faqs" CASCADE`);
    await queryRunner.query(`DROP TABLE IF EXISTS "event_packages" CASCADE`);
    await queryRunner.query(`DROP TABLE IF EXISTS "events" CASCADE`);
    await queryRunner.query(`DROP TABLE IF EXISTS "users" CASCADE`);

    await queryRunner.query(`DROP TYPE IF EXISTS "public"."refunds_requestedbytype_enum" CASCADE`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."refunds_status_enum" CASCADE`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."application_status_logs_actortype_enum" CASCADE`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."payments_status_enum" CASCADE`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."applications_status_enum" CASCADE`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."applications_paymentstatus_enum" CASCADE`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."applications_referralsource_enum" CASCADE`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."email_outbox_status_enum" CASCADE`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."contact_enquiries_status_enum" CASCADE`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."contact_enquiries_reason_enum" CASCADE`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."event_packages_icontype_enum" CASCADE`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."events_status_enum" CASCADE`);
    await queryRunner.query(`DROP TYPE IF EXISTS "public"."users_role_enum" CASCADE`);
  }
}
