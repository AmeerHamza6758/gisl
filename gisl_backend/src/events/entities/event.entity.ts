import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  type Relation,
} from 'typeorm';
import { EventPackageEntity } from '../../packages/entities/event-package.entity.js';
import { FaqEntity } from '../../faqs/entities/faq.entity.js';
import { UserEntity } from '../../auth/entities/user.entity.js';
import { ApplicationEntity } from '../../applications/entities/application.entity.js';

export enum EventStatus {
  DRAFT = 'DRAFT',
  PUBLISHED = 'PUBLISHED',
  CLOSED = 'CLOSED',
}

@Entity({ name: 'events' })
export class EventEntity {
  @PrimaryGeneratedColumn({ primaryKeyConstraintName: 'PK_events_id' })
  id: number;

  @Column({ type: 'varchar', length: 200 })
  name: string;

  @Column({ type: 'varchar', length: 50 })
  shortName: string;

  @Index('IDX_events_slug', { unique: true })
  @Column({ type: 'varchar', unique: true, length: 100 })
  slug: string;

  @Column({ type: 'text' })
  description: string;

  /** Event logo image URL or SVG path */
  @Column({ type: 'varchar', length: 500, nullable: true })
  logoUrl: string | null;

  @Index('IDX_events_status')
  @Column({
    type: 'enum',
    enum: EventStatus,
    default: EventStatus.DRAFT,
  })
  status: EventStatus;

  /** Flag to indicate whether applications are open / active */
  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  /** Flag to indicate if featured on homepage card */
  @Column({ type: 'boolean', default: false })
  isFeatured: boolean;

  @Column({ type: 'varchar', length: 100 })
  hostCountry: string;

  @Column({ type: 'varchar', length: 100 })
  hostCity: string;

  @Column({ type: 'date' })
  startDate: string;

  @Column({ type: 'date' })
  endDate: string;

  @Column({ type: 'timestamptz' })
  applicationDeadline: Date;

  @Column({ type: 'varchar', length: 255, nullable: true })
  resultsNotice: string | null;

  @Column({ type: 'int', nullable: true, default: null })
  createdById: number | null;

  @ManyToOne(() => UserEntity, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'createdById', foreignKeyConstraintName: 'FK_events_created_by' })
  createdBy?: Relation<UserEntity> | null;

  @OneToMany(() => EventPackageEntity, (pkg) => pkg.event)
  packages?: Relation<EventPackageEntity>[];

  @OneToMany(() => FaqEntity, (faq) => faq.event)
  faqs?: Relation<FaqEntity>[];

  @OneToMany(() => ApplicationEntity, (app) => app.event)
  applications?: Relation<ApplicationEntity>[];

  @CreateDateColumn({ type: 'timestamp with time zone' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp with time zone' })
  updatedAt: Date;

  @DeleteDateColumn({ type: 'timestamp with time zone', nullable: true })
  deletedAt?: Date | null;
}
