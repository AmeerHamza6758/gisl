import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { EventsService } from './events.service.js';
import { EventStatus } from './entities/event.entity.js';
import { CreateEventDto } from './dto/create-event.dto.js';

/** Public endpoints for website visitors */
@Controller('events')
export class EventsController {
  constructor(private readonly eventsService: EventsService) {}

  @Get()
  findAll(@Query('status') status?: EventStatus) {
    return this.eventsService.findPublic(status ?? EventStatus.PUBLISHED);
  }

  @Get('featured')
  findFeatured() {
    return this.eventsService.findFeatured();
  }

  @Get(':slug')
  findOne(@Param('slug') slug: string) {
    return this.eventsService.findPublicBySlug(slug);
  }

  /** Add Event API */
  @Post()
  async create(@Body() dto: CreateEventDto) {
    const data = await this.eventsService.create(dto);
    return { message: 'Event created successfully', data };
  }
}
