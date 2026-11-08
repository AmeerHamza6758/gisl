import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { minutes, Throttle, ThrottlerGuard } from '@nestjs/throttler';
import { ApplicationsService } from './applications.service.js';
import { assertValidCv, cvUploadOptions, type CvFile } from './cv-upload.js';
import { ApplicationStatusQueryDto } from './dto/application-status-query.dto.js';
import { CreateApplicationDto } from './dto/create-application.dto.js';

/** Public endpoints used by the website's apply page */
@Controller()
export class ApplicationsController {
  constructor(private readonly applicationsService: ApplicationsService) {}

  /** multipart/form-data: form fields + `cv` (PDF, max 10MB) */
  @UseGuards(ThrottlerGuard)
  @Throttle({ default: { limit: 10, ttl: minutes(1) } })
  @Post('events/:eventSlug/applications')
  @UseInterceptors(FileInterceptor('cv', cvUploadOptions))
  async create(
    @Param('eventSlug') eventSlug: string,
    @Body() dto: CreateApplicationDto,
    @UploadedFile() cv: CvFile | undefined,
  ) {
    const data = await this.applicationsService.create(
      eventSlug.toLowerCase(),
      dto,
      assertValidCv(cv),
    );
    return { message: 'Application saved. Complete the payment to submit it.', data };
  }

  @Get('applications/:reference/status')
  getStatus(@Param('reference') reference: string, @Query() query: ApplicationStatusQueryDto) {
    return this.applicationsService.getPublicStatus(reference, query.email);
  }

  @Get('applications/session/:sessionId/status')
  getStatusBySession(@Param('sessionId') sessionId: string) {
    return this.applicationsService.getPublicStatusBySession(sessionId);
  }
}
