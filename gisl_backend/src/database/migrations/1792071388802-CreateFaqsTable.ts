import { MigrationInterface, QueryRunner } from 'typeorm';

export class CreateFaqsTable1792071388802 implements MigrationInterface {
  name = 'CreateFaqsTable1792071388802';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE "faqs" (
        "id" SERIAL NOT NULL,
        "question" character varying(500) NOT NULL,
        "answer" text NOT NULL,
        "category" character varying(100),
        "order" integer NOT NULL DEFAULT '0',
        "isActive" boolean NOT NULL DEFAULT true,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "PK_2ddf4f2c910f8e8fa2663a67bf0" PRIMARY KEY ("id")
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "faqs"`);
  }
}
