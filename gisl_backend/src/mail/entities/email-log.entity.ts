import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity({ name: 'email_logs' })
export class EmailLogEntity {
  @PrimaryGeneratedColumn({ primaryKeyConstraintName: 'PK_email_logs_id' })
  id: number;

  @Index('IDX_email_logs_to')
  @Column({ type: 'varchar', length: 254 })
  to: string;

  @Column({ type: 'varchar', length: 500 })
  subject: string;

  @Column({ type: 'varchar', length: 100, nullable: true })
  template: string | null;

  @Index('IDX_email_logs_status')
  @Column({ type: 'varchar', length: 50 })
  status: string;

  @Column({ type: 'text', nullable: true, default: null })
  errorMessage: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true, default: null })
  providerMessageId: string | null;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;
}
