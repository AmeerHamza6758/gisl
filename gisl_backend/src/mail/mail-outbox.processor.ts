import { Injectable, Logger, OnApplicationBootstrap, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EmailOutboxEntity, EmailStatus } from './entities/email-outbox.entity.js';
import { EmailLogEntity } from './entities/email-log.entity.js';
import { MailTransportService } from './mail-transport.service.js';
import { MailService } from './mail.service.js';

type ClaimedEmail = Pick<EmailOutboxEntity, 'id' | 'template' | 'to' | 'data' | 'attempts'>;

const STUCK_AFTER_MINUTES = 10;
const BASE_RETRY_MS = 60_000;
const MAX_RETRY_MS = 60 * 60_000;

@Injectable()
export class MailOutboxProcessor implements OnApplicationBootstrap, OnModuleDestroy {
  private readonly logger = new Logger(MailOutboxProcessor.name);
  private readonly pollIntervalMs: number;
  private readonly batchSize: number;
  private readonly maxAttempts: number;
  private timer: NodeJS.Timeout | null = null;
  private running = false;
  private stopping = false;

  constructor(
    @InjectRepository(EmailOutboxEntity)
    private readonly outboxRepository: Repository<EmailOutboxEntity>,
    @InjectRepository(EmailLogEntity)
    private readonly emailLogRepository: Repository<EmailLogEntity>,
    private readonly transport: MailTransportService,
    private readonly mailService: MailService,
    config: ConfigService,
  ) {
    this.pollIntervalMs = config.get<number>('mail.pollIntervalMs') ?? 5000;
    this.batchSize = config.get<number>('mail.batchSize') ?? 20;
    this.maxAttempts = config.get<number>('mail.maxAttempts') ?? 8;
  }

  onApplicationBootstrap(): void {
    this.timer = setInterval(() => void this.tick(), this.pollIntervalMs);
  }

  onModuleDestroy(): void {
    this.stopping = true;
    if (this.timer) clearInterval(this.timer);
  }

  private async tick(): Promise<void> {
    if (this.running || this.stopping || !this.transport.isConfigured) return;
    this.running = true;
    try {
      await this.releaseStuck();
      let claimed: ClaimedEmail[];
      do {
        claimed = await this.claimBatch();
        await Promise.all(claimed.map((email) => this.deliver(email)));
      } while (claimed.length === this.batchSize && !this.stopping);
    } catch (error) {
      this.logger.error(`Outbox cycle failed: ${(error as Error).message}`);
    } finally {
      this.running = false;
    }
  }

  private async claimBatch(): Promise<ClaimedEmail[]> {
    const result: unknown = await this.outboxRepository.query(
      `UPDATE "email_outbox"
          SET "status" = $1, "lockedAt" = now(), "attempts" = "attempts" + 1, "updatedAt" = now()
        WHERE "id" IN (
          SELECT "id" FROM "email_outbox"
           WHERE "status" = $2 AND "nextAttemptAt" <= now()
           ORDER BY "id"
           LIMIT $3
           FOR UPDATE SKIP LOCKED
        )
        RETURNING "id", "template", "to", "data", "attempts"`,
      [EmailStatus.SENDING, EmailStatus.PENDING, this.batchSize],
    );
    const rows = Array.isArray(result) && Array.isArray(result[0]) ? result[0] : result;
    return (rows as ClaimedEmail[]) ?? [];
  }

  private async deliver(email: ClaimedEmail): Promise<void> {
    let renderedSubject = `[${email.template}]`;
    try {
      const rendered = this.mailService.render(email.template, email.data);
      renderedSubject = rendered.subject;
      const messageId = await this.transport.deliver(email.to, rendered);
      await this.outboxRepository.update(email.id, {
        status: EmailStatus.SENT,
        sentAt: new Date(),
        lockedAt: null,
        lastError: null,
        providerMessageId: messageId?.slice(0, 255) ?? null,
      });

      await this.emailLogRepository.save(
        this.emailLogRepository.create({
          to: email.to,
          subject: renderedSubject,
          template: email.template,
          status: 'SENT',
          providerMessageId: messageId?.slice(0, 255) ?? null,
        }),
      );
    } catch (error) {
      const message = (error as Error).message ?? String(error);
      const exhausted = email.attempts >= this.maxAttempts;
      const delay = Math.min(BASE_RETRY_MS * 2 ** (email.attempts - 1), MAX_RETRY_MS);

      await this.outboxRepository.update(email.id, {
        status: exhausted ? EmailStatus.FAILED : EmailStatus.PENDING,
        nextAttemptAt: new Date(Date.now() + delay),
        lockedAt: null,
        lastError: message.slice(0, 2000),
      });

      await this.emailLogRepository.save(
        this.emailLogRepository.create({
          to: email.to,
          subject: renderedSubject,
          template: email.template,
          status: 'FAILED',
          errorMessage: message.slice(0, 2000),
        }),
      );

      const log = `Email #${email.id} ("${email.template}" to ${email.to}) attempt ${email.attempts} failed: ${message}`;
      if (exhausted) this.logger.error(`${log} — giving up`);
      else this.logger.warn(`${log} — retrying in ${Math.round(delay / 1000)}s`);
    }
  }

  private async releaseStuck(): Promise<void> {
    await this.outboxRepository.query(
      `UPDATE "email_outbox"
          SET "status" = $1, "lockedAt" = NULL, "updatedAt" = now()
        WHERE "status" = $2 AND "lockedAt" < now() - ($3 || ' minutes')::interval`,
      [EmailStatus.PENDING, EmailStatus.SENDING, String(STUCK_AFTER_MINUTES)],
    );
  }
}
