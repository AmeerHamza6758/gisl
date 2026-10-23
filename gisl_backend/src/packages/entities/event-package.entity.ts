import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  Unique,
  UpdateDateColumn,
} from 'typeorm';

/** Drives the card's icon and colour scheme on the website */
export enum PackageIconType {
  AWARD = 'AWARD',
  TICKET = 'TICKET',
  PRESENTATION = 'PRESENTATION',
  MAIL = 'MAIL',
}

/**
 * A participation category (Fully Funded, Forum Access, ...) for one event.
 * Events are not in the database yet, so packages reference them by slug.
 */
@Entity({ name: 'event_packages' })
@Unique('UQ_event_packages_event_slug', ['eventSlug', 'slug'])
export class EventPackageEntity {
  @PrimaryGeneratedColumn({ primaryKeyConstraintName: 'PK_event_packages' })
  id: number;

  @Index('IDX_event_packages_eventSlug')
  @Column({ type: 'varchar', length: 100 })
  eventSlug: string;

  @Column({ type: 'varchar', length: 100 })
  slug: string;

  @Column({ type: 'varchar', length: 200 })
  name: string;

  @Column({ type: 'varchar', length: 100 })
  shortName: string;

  @Column({ type: 'varchar', length: 100 })
  badge: string;

  @Column({ type: 'varchar', length: 100, nullable: true, default: null })
  subBadge: string | null;

  /** Amount in the smallest currency unit (cents): 1849 = $18.49 */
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

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
