import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FaqsService } from './faqs.service.js';
import { FaqsController } from './faqs.controller.js';
import { FaqEntity } from './entities/faq.entity.js';
import { EventEntity } from '../events/entities/event.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([FaqEntity])],
  controllers: [FaqsController],
  providers: [FaqsService],
  exports: [FaqsService],
})
export class FaqsModule {}

