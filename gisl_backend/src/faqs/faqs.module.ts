import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FaqsService } from './faqs.service.js';
import { FaqsController } from './faqs.controller.js';
import { AdminFaqsController } from './admin-faqs.controller.js';
import { FaqEntity } from './entities/faq.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([FaqEntity])],
  controllers: [FaqsController, AdminFaqsController],
  providers: [FaqsService],
  exports: [FaqsService],
})
export class FaqsModule {}

