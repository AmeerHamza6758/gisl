import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  Res,
  StreamableFile,
  UseGuards,
} from '@nestjs/common';
import type { Response } from 'express';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard.js';
import { CurrentUser } from '../common/decorators/current-user.decorator.js';
import { UserEntity } from '../auth/entities/user.entity.js';
import { ApplicationsService, type ApplicationDocument } from './applications.service.js';
import { QueryApplicationsDto } from './dto/query-applications.dto.js';
import { UpdateApplicationStatusDto } from './dto/update-application-status.dto.js';

@UseGuards(JwtAuthGuard)
@Controller('admin/applications')
export class AdminApplicationsController {
  constructor(private readonly applicationsService: ApplicationsService) {}

  @Get()
  findAll(@Query() query: QueryApplicationsDto) {
    return this.applicationsService.findAll(query);
  }

  /** Same filters as the list, without pagination. Declared before `:id`. */
  @Get('export')
  async export(@Query() query: QueryApplicationsDto) {
    const csv = await this.applicationsService.exportCsv(query);
    const date = new Date().toISOString().slice(0, 10);
    return new StreamableFile(Buffer.from(csv, 'utf8'), {
      type: 'text/csv; charset=utf-8',
      disposition: `attachment; filename="applications-${date}.csv"`,
    });
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.applicationsService.findOne(id);
  }

  /** `?inline=true` renders the file in the browser (view); otherwise it downloads */
  @Get(':id/cv')
  getCv(
    @Param('id', ParseIntPipe) id: number,
    @Query('inline') inline: string | undefined,
    @Res({ passthrough: true }) res: Response,
  ) {
    return this.sendDocument(id, 'cv', inline, res);
  }

  @Get(':id/photo')
  getPhoto(
    @Param('id', ParseIntPipe) id: number,
    @Query('inline') inline: string | undefined,
    @Res({ passthrough: true }) res: Response,
  ) {
    return this.sendDocument(id, 'photo', inline, res);
  }

  @Get(':id/passport')
  getPassport(
    @Param('id', ParseIntPipe) id: number,
    @Query('inline') inline: string | undefined,
    @Res({ passthrough: true }) res: Response,
  ) {
    return this.sendDocument(id, 'passport', inline, res);
  }

  @Patch(':id/status')
  async updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateApplicationStatusDto,
    @CurrentUser() user: UserEntity,
  ) {
    const data = await this.applicationsService.updateStatus(id, dto, user);
    return { message: 'Application status updated', data };
  }

  @Post(':id/refund')
  async refund(
    @Param('id', ParseIntPipe) id: number,
    @Body('reason') reason: string,
    @CurrentUser() user: UserEntity,
  ) {
    const data = await this.applicationsService.refundApplication(
      id,
      reason || 'Requested by admin',
      user,
    );
    return { message: 'Application refunded successfully', data };
  }

  @Post(':id/sync-stripe')
  async syncStripe(@Param('id', ParseIntPipe) id: number) {
    const data = await this.applicationsService.syncStripeStatus(id);
    return { message: 'Application synced with Stripe', data };
  }

  private async sendDocument(
    id: number,
    document: ApplicationDocument,
    inline: string | undefined,
    res: Response,
  ) {
    const result = await this.applicationsService.getDocument(id, document);
    if (result.url) {
      return res.redirect(result.url);
    }
    res.set({ 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' });
    return new StreamableFile(result.stream!, {
      type: result.contentType,
      length: result.length,
      disposition: `${inline === 'true' ? 'inline' : 'attachment'}; filename="${result.fileName}"`,
    });
  }
}
