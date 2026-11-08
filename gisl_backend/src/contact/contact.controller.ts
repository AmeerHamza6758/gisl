import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { minutes, Throttle, ThrottlerGuard } from '@nestjs/throttler';
import { ContactService } from './contact.service.js';
import { CreateContactEnquiryDto } from './dto/create-contact-enquiry.dto.js';
import { QueryContactEnquiriesDto } from './dto/query-contact-enquiries.dto.js';
import { UpdateContactEnquiryStatusDto } from './dto/update-contact-enquiry-status.dto.js';
import { Public } from '../common/decorators/public.decorator.js';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard.js';

@UseGuards(JwtAuthGuard)
@Controller('contact')
export class ContactController {
  constructor(private readonly contactService: ContactService) {}

  /** Public: submitted by the website Contact Us form */
  @UseGuards(ThrottlerGuard)
  @Throttle({ default: { limit: 5, ttl: minutes(1) } })
  @Public()
  @Post()
  create(@Body() dto: CreateContactEnquiryDto) {
    return this.contactService.create(dto);
  }

  @Get()
  findAll(@Query() query: QueryContactEnquiriesDto) {
    return this.contactService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.contactService.findOne(id);
  }

  @Patch(':id/status')
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateContactEnquiryStatusDto,
  ) {
    return this.contactService.updateStatus(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.contactService.remove(id);
  }
}
