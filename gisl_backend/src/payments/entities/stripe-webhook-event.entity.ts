import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity({ name: 'stripe_webhook_events' })
export class StripeWebhookEventEntity {
  @PrimaryGeneratedColumn({ primaryKeyConstraintName: 'PK_stripe_webhook_events_id' })
  id: number;

  @Index('UQ_stripe_webhook_events_stripe_event_id', { unique: true })
  @Column({ type: 'varchar', length: 255, unique: true })
  stripeEventId: string;

  @Column({ type: 'varchar', length: 100 })
  type: string;

  @Column({ type: 'varchar', length: 50, default: 'processed' })
  status: string;

  @Column({ type: 'jsonb', nullable: true, default: null })
  payload: any;

  @CreateDateColumn({ type: 'timestamp' })
  processedAt: Date;
}
