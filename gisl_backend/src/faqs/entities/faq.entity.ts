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
import { EventEntity } from '../../events/entities/event.entity.js';

@Entity({ name: 'faqs' })
export class FaqEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'varchar', length: 500 })
  question: string;

  @Column({ type: 'text' })
  answer: string;

  /** Category of FAQ: e.g. 'GENERAL' for landing page, or 'EVENT' / custom */
  @Index('IDX_faqs_category')
  @Column({ type: 'varchar', length: 100, default: 'GENERAL' })
  category: string;

  /** Event slug for event-specific FAQs, null for general landing page FAQs */
  @Index('IDX_faqs_eventSlug')
  @Column({ type: 'varchar', length: 100, nullable: true })
  eventSlug: string | null;

  @Column({ type: 'int', nullable: true })
  eventId: number | null;

  @ManyToOne(() => EventEntity, (event) => event.faqs, {
    nullable: true,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'eventId' })
  event?: EventEntity | null;

  @Column({ type: 'int', default: 0 })
  order: number;

  @Column({ type: 'boolean', default: true })
  isActive: boolean;

  @CreateDateColumn({ type: 'timestamp' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamp' })
  updatedAt: Date;
}

export { FaqEntity as Faq };
