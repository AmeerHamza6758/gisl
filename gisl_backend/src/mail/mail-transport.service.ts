import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  createTransport,
  type Mail,
  type SMTPPoolOptions,
  type SMTPPoolSentMessageInfo,
} from 'nodemailer';
import type { RenderedEmail } from './templates/index.js';

type PooledTransporter = Mail<SMTPPoolSentMessageInfo, SMTPPoolOptions>;

@Injectable()
export class MailTransportService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(MailTransportService.name);
  private readonly transporter: PooledTransporter | null;
  private readonly from: { name: string; address: string };
  private readonly replyTo?: string;

  constructor(config: ConfigService) {
    const host = config.get<string>('mail.host');
    this.from = {
      name: config.get<string>('mail.fromName') ?? 'GISL',
      address: config.get<string>('mail.from') ?? '',
    };
    this.replyTo = config.get<string>('mail.replyTo') || undefined;

    this.transporter = host
      ? createTransport({
          pool: true,
          host,
          port: config.get<number>('mail.port'),
          secure: config.get<boolean>('mail.secure'),
          auth: config.get<string>('mail.user')
            ? { user: config.get<string>('mail.user'), pass: config.get<string>('mail.password') }
            : undefined,
          maxConnections: config.get<number>('mail.poolMaxConnections'),
          rateDelta: 1000,
          rateLimit: config.get<number>('mail.rateLimitPerSecond'),
        })
      : null;
  }

  get isConfigured(): boolean {
    return this.transporter !== null;
  }

  async onModuleInit(): Promise<void> {
    if (!this.transporter) {
      this.logger.warn('MAIL_HOST is not set — emails will be queued but not sent');
      return;
    }
    try {
      await this.transporter.verify();
      this.logger.log('SMTP connection verified');
    } catch (error) {
      this.logger.error(`SMTP verification failed: ${(error as Error).message}`);
    }
  }

  onModuleDestroy(): void {
    this.transporter?.close();
  }

  async deliver(to: string, email: RenderedEmail): Promise<string> {
    if (!this.transporter) {
      throw new Error('Mail transport is not configured (MAIL_HOST is empty)');
    }
    const info = await this.transporter.sendMail({
      from: this.from,
      to,
      replyTo: this.replyTo,
      subject: email.subject,
      html: email.html,
      text: email.text,
    });
    return info.messageId;
  }
}
