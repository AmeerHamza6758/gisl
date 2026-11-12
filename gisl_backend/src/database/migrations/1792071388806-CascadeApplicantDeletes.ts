import { MigrationInterface, QueryRunner } from 'typeorm';

export class CascadeApplicantDeletes1792071388806 implements MigrationInterface {
  name = 'CascadeApplicantDeletes1792071388806';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await this.setForeignKeys(queryRunner, 'CASCADE');
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await this.setForeignKeys(queryRunner, 'RESTRICT');
  }

  private async setForeignKeys(queryRunner: QueryRunner, rule: 'CASCADE' | 'RESTRICT') {
    const keys = [
      { table: 'applications', name: 'FK_applications_applicant', column: 'applicantId', ref: 'applicants' },
      { table: 'payments', name: 'FK_payments_application', column: 'applicationId', ref: 'applications' },
      { table: 'refunds', name: 'FK_refunds_payment', column: 'paymentId', ref: 'payments' },
    ];
    for (const { table, name, column, ref } of keys) {
      await queryRunner.query(`ALTER TABLE "${table}" DROP CONSTRAINT IF EXISTS "${name}"`);
      await queryRunner.query(
        `ALTER TABLE "${table}" ADD CONSTRAINT "${name}" FOREIGN KEY ("${column}")
           REFERENCES "${ref}"("id") ON DELETE ${rule} ON UPDATE NO ACTION`,
      );
    }
  }
}
