import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
  type Relation,
} from 'typeorm';
import { ApplicationEntity } from './application.entity.js';

@Entity({ name: 'applicants' })
export class ApplicantEntity {
  @PrimaryGeneratedColumn({ primaryKeyConstraintName: 'PK_applicants_id' })
  id: number;

  @Index('IDX_applicants_email', { unique: true })
  @Column({ type: 'varchar', length: 254, unique: true })
  email: string;

  @Index('IDX_applicants_stripe_customer_id', { unique: true })
  @Column({ type: 'varchar', length: 255, unique: true, nullable: true, default: null })
  stripeCustomerId: string | null;

  @Column({ type: 'varchar', length: 120, nullable: true, default: null })
  fullName: string | null;

  @Column({ type: 'varchar', length: 25, nullable: true, default: null })
  phoneNumber: string | null;

  @OneToMany(() => ApplicationEntity, (app) => app.applicant)
  applications?: Relation<ApplicationEntity>[];

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}
