import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum EmailStatus {
  PENDING = 'PENDING',
  SENDING = 'SENDING',
  SENT = 'SENT',
  FAILED = 'FAILED',
}

@Entity({ name: 'email_outbox' })
@Index('IDX_email_outbox_pending', ['status', 'nextAttemptAt'])
export class EmailOutboxEntity {
  @PrimaryGeneratedColumn({ primaryKeyConstraintName: 'PK_email_outbox' })
  id: number;

  @Column({ type: 'varchar', length: 100 })
  template: string;

  @Column({ type: 'varchar', length: 254 })
  to: string;

  @Column({ type: 'jsonb' })
  data: Record<string, unknown>;

  @Index('UQ_email_outbox_dedupeKey', { unique: true })
  @Column({ type: 'varchar', length: 200, unique: true, nullable: true, default: null })
  dedupeKey: string | null;

  @Column({ type: 'enum', enum: EmailStatus, default: EmailStatus.PENDING })
  status: EmailStatus;

  @Column({ type: 'int', default: 0 })
  attempts: number;

  @Column({ type: 'timestamptz', default: () => 'now()' })
  nextAttemptAt: Date;

  @Column({ type: 'timestamptz', nullable: true, default: null })
  lockedAt: Date | null;

  @Column({ type: 'text', nullable: true, default: null })
  lastError: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true, default: null })
  providerMessageId: string | null;

  @Column({ type: 'timestamptz', nullable: true, default: null })
  sentAt: Date | null;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt: Date;
}
