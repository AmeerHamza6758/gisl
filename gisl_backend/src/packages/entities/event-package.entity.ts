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
  Unique,
  UpdateDateColumn,
  type Relation,
} from 'typeorm';
import { EventEntity } from '../../events/entities/event.entity.js';
import { ApplicationEntity } from '../../applications/entities/application.entity.js';

export enum PackageIconType {
  AWARD = 'AWARD',
  TICKET = 'TICKET',
  PRESENTATION = 'PRESENTATION',
  MAIL = 'MAIL',
}

@Entity({ name: 'event_packages' })
@Unique('UQ_event_packages_event_slug', ['eventSlug', 'slug'])
export class EventPackageEntity {
  @PrimaryGeneratedColumn({ primaryKeyConstraintName: 'PK_event_packages' })
  id: number;

  @Index('IDX_event_packages_eventSlug')
  @Column({ type: 'varchar', length: 100 })
  eventSlug: string;

  @Column({ type: 'int', nullable: true })
  eventId: number | null;

  @ManyToOne(() => EventEntity, (event) => event.packages, {
    nullable: true,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'eventId' })
  event?: Relation<EventEntity> | null;

  @Column({ type: 'varchar', length: 100 })
  slug: string;

  @Column({ type: 'varchar', length: 200 })
  name: string;

  @Column({ type: 'varchar', length: 100 })
  badge: string;

  @Column({ type: 'varchar', length: 100, nullable: true, default: null })
  subBadge: string | null;

  @Column({ type: 'int', nullable: true, default: null })
  totalSeats: number | null;

  @Column({ type: 'int' })
  price: number;

  @Column({ type: 'char', length: 3, default: 'USD' })
  currency: string;

  @Column({ type: 'varchar', length: 150, nullable: true, default: null })
  priceNote: string | null;

  @Column({ type: 'text', nullable: true, default: null })
  notice: string | null;

  @Column({ type: 'text', array: true, default: () => "'{}'" })
  features: string[];

  @Column({ type: 'enum', enum: PackageIconType, default: PackageIconType.TICKET })
  iconType: PackageIconType;

  @Column({ type: 'boolean', default: false })
  isFeatured: boolean;

  @Column({ type: 'int', default: 0 })
  order: number;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @OneToMany(() => ApplicationEntity, (app) => app.package)
  applications?: Relation<ApplicationEntity>[];

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;

  @DeleteDateColumn({ type: 'timestamp', nullable: true })
  deletedAt?: Date | null;
}
