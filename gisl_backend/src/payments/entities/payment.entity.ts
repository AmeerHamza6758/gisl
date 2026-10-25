import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  type Relation,
} from 'typeorm';
import { ApplicationEntity } from '../../applications/entities/application.entity.js';
import { RefundEntity } from './refund.entity.js';

export enum PaymentStatus {
  PENDING = 'pending',
  SUCCEEDED = 'succeeded',
  FAILED = 'failed',
  REFUNDED = 'refunded',
  PARTIALLY_REFUNDED = 'partially_refunded',
}

@Entity({ name: 'payments' })
export class PaymentEntity {
  @PrimaryGeneratedColumn({ primaryKeyConstraintName: 'PK_payments_id' })
  id: number;

  @Index('IDX_payments_application_id')
  @Column({ type: 'int' })
  applicationId: number;

  @ManyToOne(() => ApplicationEntity, (app) => app.payments, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'applicationId', foreignKeyConstraintName: 'FK_payments_application' })
  application?: Relation<ApplicationEntity>;

  @Index('IDX_payments_stripe_session_id')
  @Column({ type: 'varchar', length: 255, nullable: true, default: null })
  stripeSessionId: string | null;

  @Index('UQ_payments_stripe_payment_intent_id', { unique: true })
  @Column({ type: 'varchar', length: 255, unique: true, nullable: true, default: null })
  stripePaymentIntentId: string | null;

  @Column({ type: 'int' })
  amountMinor: number;

  @Column({ type: 'char', length: 3, default: 'USD' })
  currency: string;

  @Index('IDX_payments_status')
  @Column({
    type: 'enum',
    enum: PaymentStatus,
    default: PaymentStatus.PENDING,
  })
  status: PaymentStatus;

  @Column({ type: 'varchar', length: 500, nullable: true, default: null })
  receiptUrl: string | null;

  @Column({ type: 'text', nullable: true, default: null })
  errorMessage: string | null;

  @OneToMany(() => RefundEntity, (r) => r.payment)
  refunds?: Relation<RefundEntity>[];

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
