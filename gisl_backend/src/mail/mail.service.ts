import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { QueryDeepPartialEntity } from 'typeorm/query-builder/QueryPartialEntity.js';
import { EmailOutboxEntity } from './entities/email-outbox.entity.js';
import {
  isTemplateName,
  TEMPLATES,
  type CommonTemplateData,
  type RenderedEmail,
  type TemplateDataMap,
  type TemplateName,
} from './templates/index.js';

export interface SendOptions {
  dedupeKey?: string;
}

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private readonly common: Omit<CommonTemplateData, 'year'>;

  constructor(
    @InjectRepository(EmailOutboxEntity)
    private readonly outboxRepository: Repository<EmailOutboxEntity>,
    config: ConfigService,
  ) {
    this.common = {
      supportEmail: config.get<string>('mail.supportEmail') ?? '',
      websiteUrl: config.get<string>('app.frontendUrl') ?? '',
    };
  }

  async send<T extends TemplateName>(
    template: T,
    to: string,
    data: TemplateDataMap[T],
    options: SendOptions = {},
  ): Promise<boolean> {
    const row = {
      template,
      to: to.trim().toLowerCase(),
      data,
      dedupeKey: options.dedupeKey ?? null,
    } as unknown as QueryDeepPartialEntity<EmailOutboxEntity>;

    const result = await this.outboxRepository
      .createQueryBuilder()
      .insert()
      .into(EmailOutboxEntity)
      .values(row)
      .orIgnore()
      .returning(['id'])
      .execute();

    const queued = result.raw.length > 0;
    if (!queued) {
      this.logger.debug(`Skipped duplicate email "${template}" (${options.dedupeKey})`);
    }
    return queued;
  }

  async sendSafely<T extends TemplateName>(
    template: T,
    to: string,
    data: TemplateDataMap[T],
    options: SendOptions = {},
  ): Promise<void> {
    try {
      await this.send(template, to, data, options);
    } catch (error) {
      this.logger.error(`Could not queue email "${template}" to ${to}: ${(error as Error).message}`);
    }
  }

  render(template: string, data: Record<string, unknown>): RenderedEmail {
    if (!isTemplateName(template)) {
      throw new Error(`Unknown email template "${template}"`);
    }
    const definition = TEMPLATES[template] as (typeof TEMPLATES)[TemplateName];
    const fullData = { ...this.common, year: new Date().getFullYear(), ...data } as never;
    return {
      subject: definition.subject(fullData),
      html: definition.html(fullData),
      text: definition.text(fullData),
    };
  }
}
