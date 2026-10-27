import { Global, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmailOutboxEntity } from './entities/email-outbox.entity.js';
import { EmailLogEntity } from './entities/email-log.entity.js';
import { MailOutboxProcessor } from './mail-outbox.processor.js';
import { MailTransportService } from './mail-transport.service.js';
import { MailService } from './mail.service.js';

@Global()
@Module({
  imports: [TypeOrmModule.forFeature([EmailOutboxEntity, EmailLogEntity])],
  providers: [MailService, MailTransportService, MailOutboxProcessor],
  exports: [MailService],
})
export class MailModule {}
