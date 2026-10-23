import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { EventPackageEntity } from '../../packages/entities/event-package.entity.js';

export enum ApplicationStatus {
  /** Form submitted, waiting for Stripe to confirm the payment */
  PENDING_PAYMENT = 'PENDING_PAYMENT',
  /** Paid; waiting for the selection team */
  SUBMITTED = 'SUBMITTED',
  ACCEPTED = 'ACCEPTED',
  REJECTED = 'REJECTED',
}

export enum PaymentStatus {
  UNPAID = 'UNPAID',
  PAID = 'PAID',
  FAILED = 'FAILED',
  REFUNDED = 'REFUNDED',
}

/** "How did you hear about us?" options on the apply form */
export enum ReferralSource {
  SOCIAL_MEDIA = 'SOCIAL_MEDIA',
  UNIVERSITY = 'UNIVERSITY',
  PEER_REFERRAL = 'PEER_REFERRAL',
  ONLINE_SEARCH = 'ONLINE_SEARCH',
  NEWSLETTER = 'NEWSLETTER',
  PARTNER_ORGANIZATION = 'PARTNER_ORGANIZATION',
  OTHER = 'OTHER',
}

@Entity({ name: 'applications' })
@Index('IDX_applications_event_email', ['eventSlug', 'email'])
// One paid application per email per event, enforced by the database as well
@Index('UQ_applications_paid_event_email', ['eventSlug', 'email'], {
  unique: true,
  where: `"paymentStatus" = 'PAID'`,
})
export class ApplicationEntity {
  @PrimaryGeneratedColumn({ primaryKeyConstraintName: 'PK_applications' })
  id: number;

  /** Public reference shown to the applicant, e.g. WSF2027-483920 */
  @Index('UQ_applications_reference', { unique: true })
  @Column({ type: 'varchar', length: 40 })
  reference: string;

  @Column({ type: 'varchar', length: 100 })
  eventSlug: string;

  @Column({ type: 'int' })
  packageId: number;

  @ManyToOne(() => EventPackageEntity, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'packageId', foreignKeyConstraintName: 'FK_applications_package' })
  package: EventPackageEntity;

  /* ---------- Applicant ---------- */

  @Column({ type: 'varchar', length: 120 })
  fullName: string;

  @Column({ type: 'varchar', length: 254 })
  email: string;

  @Column({ type: 'varchar', length: 6 })
  phoneCode: string;

  @Column({ type: 'varchar', length: 20 })
  phoneNumber: string;

  /** ISO 3166-1 alpha-2, see countries module */
  @Column({ type: 'varchar', length: 2 })
  countryCode: string;

  @Column({ type: 'date' })
  dateOfBirth: string;

  @Column({ type: 'varchar', length: 150 })
  educationOrJob: string;

  @Column({ type: 'varchar', length: 200 })
  organization: string;

  @Column({ type: 'text' })
  motivation: string;

  @Column({ type: 'enum', enum: ReferralSource })
  referralSource: ReferralSource;

  /** Storage key of the private CV file; never exposed to the public API */
  @Column({ type: 'varchar', length: 255, select: false })
  cvKey: string;

  @Column({ type: 'varchar', length: 255 })
  cvOriginalName: string;

  @Column({ type: 'timestamptz' })
  privacyAcceptedAt: Date;

  /* ---------- Payment (price is copied from the package at application time) ---------- */

  @Column({ type: 'int' })
  amount: number;

  @Column({ type: 'char', length: 3 })
  currency: string;

  @Column({ type: 'enum', enum: PaymentStatus, default: PaymentStatus.UNPAID })
  paymentStatus: PaymentStatus;

  @Index('UQ_applications_stripePaymentIntentId', { unique: true })
  @Column({ type: 'varchar', length: 255, nullable: true, default: null })
  stripePaymentIntentId: string | null;

  @Column({ type: 'timestamptz', nullable: true, default: null })
  paidAt: Date | null;

  /* ---------- Review ---------- */

  @Index('IDX_applications_status')
  @Column({ type: 'enum', enum: ApplicationStatus, default: ApplicationStatus.PENDING_PAYMENT })
  status: ApplicationStatus;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
