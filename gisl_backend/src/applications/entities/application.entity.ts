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

export enum Gender {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
  OTHER = 'OTHER',
  PREFER_NOT_TO_SAY = 'PREFER_NOT_TO_SAY',
}

export enum ForumModule {
  CLIMATE_ENERGY_CITIES = 'CLIMATE_ENERGY_CITIES',
  AI_TECH_INNOVATION = 'AI_TECH_INNOVATION',
  BUSINESS_GREEN_ECONOMY = 'BUSINESS_GREEN_ECONOMY',
  YOUTH_LEADERSHIP_COOPERATION = 'YOUTH_LEADERSHIP_COOPERATION',
}

export enum ContributionArea {
  MODERATING_SESSIONS = 'MODERATING_SESSIONS',
  PANELLIST = 'PANELLIST',
  PRESENTING_PROJECT = 'PRESENTING_PROJECT',
  GROUP_DISCUSSIONS = 'GROUP_DISCUSSIONS',
  VOLUNTEERING = 'VOLUNTEERING',
  PHOTOGRAPHY = 'PHOTOGRAPHY',
  VIDEOGRAPHY_MEDIA = 'VIDEOGRAPHY_MEDIA',
  CONTENT_SOCIAL_MEDIA = 'CONTENT_SOCIAL_MEDIA',
  OTHER = 'OTHER',
}

export const CONTRIBUTION_AREA_LABELS: Record<ContributionArea, string> = {
  [ContributionArea.MODERATING_SESSIONS]: 'Moderating Sessions',
  [ContributionArea.PANELLIST]: 'Participating as a Panellist',
  [ContributionArea.PRESENTING_PROJECT]: 'Presenting a Project or Initiative',
  [ContributionArea.GROUP_DISCUSSIONS]: 'Group Discussions & Interactive Activities',
  [ContributionArea.VOLUNTEERING]: 'Volunteering & Event Support',
  [ContributionArea.PHOTOGRAPHY]: 'Photography',
  [ContributionArea.VIDEOGRAPHY_MEDIA]: 'Videography & Media Coverage',
  [ContributionArea.CONTENT_SOCIAL_MEDIA]: 'Content Creation & Social Media',
  [ContributionArea.OTHER]: 'Other',
};

const CONTRIBUTION_PACKAGE_PATTERN = /direct[\s_-]*entr(?:y|ance)|forum[\s_-]*access/i;

export function asksForContribution(pkg: { slug: string; badge: string; name: string }): boolean {
  return [pkg.slug, pkg.badge, pkg.name].some((value) => CONTRIBUTION_PACKAGE_PATTERN.test(value ?? ''));
}

export const FORUM_MODULE_LABELS: Record<ForumModule, string> = {
  [ForumModule.CLIMATE_ENERGY_CITIES]: 'Climate Action, Green Energy & Sustainable Cities',
  [ForumModule.AI_TECH_INNOVATION]: 'AI, Technology & Innovation for Sustainability',
  [ForumModule.BUSINESS_GREEN_ECONOMY]: 'Sustainable Business, Green Economy & Resource Security',
  [ForumModule.YOUTH_LEADERSHIP_COOPERATION]: 'Youth Leadership, Global Cooperation & Sustainable Development',
};

@Entity({ name: 'applications' })
@Index('IDX_applications_event_email', ['eventId', 'email'])
@Index('UQ_applications_paid_event_email', ['eventId', 'email'], {
  unique: true,
  where: `"status" NOT IN ('pending_payment', 'expired', 'cancelled', 'refunded')`,
})
export class ApplicationEntity {
  @PrimaryGeneratedColumn({ primaryKeyConstraintName: 'PK_applications' })
  id: number;

  @Index('UQ_applications_reference', { unique: true })
  @Column({ type: 'varchar', length: 40, unique: true })
  reference: string;

  /* ---------- Relations ---------- */

  @Index('IDX_applications_applicant_id')
  @Column({ type: 'int' })
  applicantId: number;

  @ManyToOne(() => ApplicantEntity, (applicant) => applicant.applications, {
    onDelete: 'CASCADE',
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

  get eventSlug(): string {
    return this.event?.slug ?? '';
  }

  @Index('IDX_applications_package_id')
  @Column({ type: 'int' })
  packageId: number;

  @ManyToOne(() => EventPackageEntity, (pkg) => pkg.applications, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'packageId', foreignKeyConstraintName: 'FK_applications_package' })
  package?: Relation<EventPackageEntity>;

  @Column({ type: 'varchar', length: 60, nullable: true, default: null })
  firstName: string | null;

  @Column({ type: 'varchar', length: 60, nullable: true, default: null })
  lastName: string | null;

  @Column({ type: 'varchar', length: 120 })
  fullName: string;

  @Column({ type: 'varchar', length: 254 })
  email: string;

  @Column({ type: 'varchar', length: 25 })
  phoneNumber: string;

  @Column({ type: 'varchar', length: 2 })
  countryCode: string;

  @Column({ type: 'varchar', length: 2, nullable: true, default: null })
  nationalityCode: string | null;

  @Column({ type: 'date' })
  dateOfBirth: string;

  @Column({ type: 'enum', enum: Gender, nullable: true, default: null })
  gender: Gender | null;

  @Column({ type: 'varchar', length: 1024, nullable: true, default: null })
  resumeLink: string | null;

  @Column({ type: 'varchar', length: 1024, nullable: true, default: null })
  profilePhotoKey: string | null;

  @Column({ type: 'varchar', length: 1024, nullable: true, default: null })
  passportKey: string | null;

  @Column({ type: 'text', nullable: true, default: null })
  professionalIntro: string | null;

  @Column({ type: 'text', nullable: true, default: null })
  contributionPlan: string | null;

  @Column({ type: 'enum', enum: ForumModule, nullable: true, default: null })
  forumModule: ForumModule | null;

  @Column({
    type: 'enum',
    enum: ContributionArea,
    enumName: 'applications_contributionareas_enum',
    array: true,
    nullable: true,
    default: null,
  })
  contributionAreas: ContributionArea[] | null;

  @Column({ type: 'varchar', length: 200, nullable: true, default: null })
  contributionOther: string | null;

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
