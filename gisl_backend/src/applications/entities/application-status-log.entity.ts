import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { ApplicationEntity } from './application.entity.js';
import { UserEntity } from '../../auth/entities/user.entity.js';

export enum StatusLogActorType {
  SYSTEM = 'system',
  ADMIN = 'admin',
  APPLICANT = 'applicant',
  STRIPE = 'stripe',
}

@Entity({ name: 'application_status_logs' })
export class ApplicationStatusLogEntity {
  @PrimaryGeneratedColumn({ primaryKeyConstraintName: 'PK_application_status_logs_id' })
  id: number;

  @Index('IDX_status_logs_application_id')
  @Column({ type: 'int' })
  applicationId: number;

  @ManyToOne(() => ApplicationEntity, (app) => app.statusLogs, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'applicationId', foreignKeyConstraintName: 'FK_status_logs_application' })
  application?: Relation<ApplicationEntity>;

  @Column({ type: 'varchar', length: 50, nullable: true })
  fromStatus: string | null;

  @Column({ type: 'varchar', length: 50 })
  toStatus: string;

  @Column({
    type: 'enum',
    enum: StatusLogActorType,
    default: StatusLogActorType.SYSTEM,
  })
  actorType: StatusLogActorType;

  @Column({ type: 'int', nullable: true, default: null })
  actorAdminId: number | null;

  @ManyToOne(() => UserEntity, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'actorAdminId', foreignKeyConstraintName: 'FK_status_logs_actor_admin' })
  actorAdmin?: Relation<UserEntity> | null;

  @Column({ type: 'text', nullable: true, default: null })
  note: string | null;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;
}
