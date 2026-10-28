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
import { EventEntity } from '../../events/entities/event.entity.js';
import { EventPackageEntity } from '../../packages/entities/event-package.entity.js';
import { ApplicantEntity } from './applicant.entity.js';
import { ApplicationStatusLogEntity } from './application-status-log.entity.js';
import { PaymentEntity, PaymentStatus } from '../../payments/entities/payment.entity.js';

export enum ApplicationStatus {
  PENDING_PAYMENT = 'pending_payment',
  /** Paid and submitted; the first status an admin sees */
  SUBMITTED = 'submitted',
  UNDER_REVIEW = 'under_review',
  APPROVED = 'approved',
  REJECTED = 'rejected',
  EXPIRED = 'expired',
  CANCELLED = 'cancelled',
  REFUNDED = 'refunded',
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
@Index('IDX_applications_event_email', ['eventId', 'email'])
@Index('UQ_applications_paid_event_email', ['eventId', 'email'], {
  unique: true,
  where: `"status" NOT IN ('pending_payment', 'expired', 'cancelled', 'refunded')`,
})
export class ApplicationEntity {
  @PrimaryGeneratedColumn({ primaryKeyConstraintName: 'PK_applications' })
  id: number;

  /** Public reference shown to the applicant, e.g. WSF2027-483920 */
  @Index('UQ_applications_reference', { unique: true })
  @Column({ type: 'varchar', length: 40, unique: true })
  reference: string;

  /* ---------- Relations ---------- */

  @Index('IDX_applications_applicant_id')
  @Column({ type: 'int' })
  applicantId: number;

  @ManyToOne(() => ApplicantEntity, (applicant) => applicant.applications, {
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'applicantId', foreignKeyConstraintName: 'FK_applications_applicant' })
  applicant?: Relation<ApplicantEntity>;

  @Index('IDX_applications_event_id')
  @Column({ type: 'int' })
  eventId: number;

  @ManyToOne(() => EventEntity, (event) => event.applications, {
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'eventId', foreignKeyConstraintName: 'FK_applications_event' })
  event?: Relation<EventEntity>;

  /** Backward-compatible getter for event slug */
  get eventSlug(): string {
    return this.event?.slug ?? '';
  }

  @Index('IDX_applications_package_id')
  @Column({ type: 'int' })
  packageId: number;

  @ManyToOne(() => EventPackageEntity, (pkg) => pkg.applications, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'packageId', foreignKeyConstraintName: 'FK_applications_package' })
  package?: Relation<EventPackageEntity>;

  /* ---------- Applicant Form Data ---------- */

  @Column({ type: 'varchar', length: 120 })
  fullName: string;

  @Column({ type: 'varchar', length: 254 })
  email: string;

  @Column({ type: 'varchar', length: 6, nullable: true, default: null })
  phoneCode: string | null;

  @Column({ type: 'varchar', length: 25 })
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

  @Column({ type: 'enum', enum: ReferralSource, default: ReferralSource.OTHER })
  referralSource: ReferralSource;

  @Column({ type: 'varchar', length: 1024, nullable: true, default: null })
  resumeLink: string | null;

  get cvUrl(): string | null {
    return this.resumeLink;
  }

  get cvOriginalName(): string {
    return this.resumeLink ? this.resumeLink.split('/').pop()?.split('?')[0] || 'Resume' : 'Resume';
  }

  @Column({ type: 'boolean', default: false })
  consents: boolean;

  /* ---------- Payment Snapshot ---------- */

  @Column({ type: 'int' })
  priceMinorAtApply: number;

  /** Backward-compatible alias for priceMinorAtApply */
  get amount(): number {
    return this.priceMinorAtApply;
  }
  set amount(val: number) {
    this.priceMinorAtApply = val;
  }

  @Column({ type: 'char', length: 3, default: 'USD' })
  currency: string;

  @Index('UQ_applications_stripePaymentIntentId', { unique: true })
  @Column({ type: 'varchar', length: 255, unique: true, nullable: true, default: null })
  stripePaymentIntentId: string | null;

  @Column({ type: 'varchar', length: 255, nullable: true, default: null })
  stripeSessionId: string | null;

  @Column({ type: 'timestamptz', nullable: true, default: null })
  paidAt: Date | null;

  /* ---------- Status ---------- */

  @Index('IDX_applications_payment_status')
  @Column({
    type: 'enum',
    enum: PaymentStatus,
    default: PaymentStatus.PENDING,
  })
  paymentStatus: PaymentStatus;

  @Index('IDX_applications_status')
  @Column({
    type: 'enum',
    enum: ApplicationStatus,
    default: ApplicationStatus.PENDING_PAYMENT,
  })
  status: ApplicationStatus;

  /* ---------- Child Collections ---------- */

  @OneToMany(() => PaymentEntity, (p) => p.application)
  payments?: Relation<PaymentEntity>[];

  @OneToMany(() => ApplicationStatusLogEntity, (log) => log.application)
  statusLogs?: Relation<ApplicationStatusLogEntity>[];

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
