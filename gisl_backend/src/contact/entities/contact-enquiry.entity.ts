import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';

export enum EnquiryReason {
  GENERAL = 'GENERAL',
  PROGRAMME_APPLICATION = 'PROGRAMME_APPLICATION',
  PARTNERSHIP = 'PARTNERSHIP',
  PRESS = 'PRESS',
  AMBASSADOR_PROGRAMME = 'AMBASSADOR_PROGRAMME',
}

export enum EnquiryStatus {
  NEW = 'NEW',
  IN_PROGRESS = 'IN_PROGRESS',
  RESOLVED = 'RESOLVED',
  ARCHIVED = 'ARCHIVED',
}

@Entity({ name: 'contact_enquiries' })
export class ContactEnquiryEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 120 })
  fullName: string;

  @Column({ type: 'varchar', length: 254 })
  email: string;

  /** ISO 3166-1 alpha-2 code, see countries module */
  @Column({ type: 'varchar', length: 2 })
  countryCode: string;

  @Column({ type: 'enum', enum: EnquiryReason, default: EnquiryReason.GENERAL })
  reason: EnquiryReason;

  @Column({ type: 'text' })
  message: string;

  @Index()
  @Column({ type: 'enum', enum: EnquiryStatus, default: EnquiryStatus.NEW })
  status: EnquiryStatus;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
