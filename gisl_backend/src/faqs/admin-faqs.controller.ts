import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard.js';
import { FaqsService } from './faqs.service.js';

@UseGuards(JwtAuthGuard)
@Controller('admin/faqs')
export class AdminFaqsController {
  constructor(private readonly faqsService: FaqsService) {}

  @Get()
  findAll(@Query('eventId') eventId?: string, @Query('scope') scope?: string) {
    const id = Number(eventId);
    return this.faqsService.findAll({
      includeInactive: true,
      allCategories: scope === 'all',
      eventId: Number.isInteger(id) && id > 0 ? id : undefined,
    });
  }
}
