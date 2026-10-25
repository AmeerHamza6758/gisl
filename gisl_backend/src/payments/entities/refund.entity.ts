import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  type Relation,
} from 'typeorm';
import { PaymentEntity } from './payment.entity.js';
import { UserEntity } from '../../auth/entities/user.entity.js';

export enum RefundStatus {
  REQUESTED = 'requested',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
}

export enum RefundRequestedByType {
  APPLICANT = 'applicant',
  ADMIN = 'admin',
}

@Entity({ name: 'refunds' })
export class RefundEntity {
  @PrimaryGeneratedColumn({ primaryKeyConstraintName: 'PK_refunds_id' })
  id: number;

  @Index('IDX_refunds_payment_id')
  @Column({ type: 'int' })
  paymentId: number;

  @ManyToOne(() => PaymentEntity, (p) => p.refunds, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'paymentId', foreignKeyConstraintName: 'FK_refunds_payment' })
  payment?: Relation<PaymentEntity>;

  @Column({ type: 'int' })
  amountMinor: number;

  @Column({ type: 'text' })
  reason: string;

  @Column({
    type: 'enum',
    enum: RefundStatus,
    default: RefundStatus.REQUESTED,
  })
  status: RefundStatus;

  @Column({
    type: 'enum',
    enum: RefundRequestedByType,
    default: RefundRequestedByType.ADMIN,
  })
  requestedByType: RefundRequestedByType;

  @Column({ type: 'int', nullable: true, default: null })
  requestedByAdminId: number | null;

  @ManyToOne(() => UserEntity, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'requestedByAdminId', foreignKeyConstraintName: 'FK_refunds_requested_by_admin' })
  requestedByAdmin?: Relation<UserEntity> | null;

  @Column({ type: 'int', nullable: true, default: null })
  approvedById: number | null;

  @ManyToOne(() => UserEntity, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'approvedById', foreignKeyConstraintName: 'FK_refunds_approved_by_admin' })
  approvedByAdmin?: Relation<UserEntity> | null;

  @Index('UQ_refunds_stripe_refund_id', { unique: true })
  @Column({ type: 'varchar', length: 255, unique: true, nullable: true, default: null })
  stripeRefundId: string | null;

  @Column({ type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' })
  requestedAt: Date;

  @Column({ type: 'timestamptz', nullable: true, default: null })
  processedAt: Date | null;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
