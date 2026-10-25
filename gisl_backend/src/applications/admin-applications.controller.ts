import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  Query,
  StreamableFile,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard.js';
import { CurrentUser } from '../common/decorators/current-user.decorator.js';
import { UserEntity } from '../auth/entities/user.entity.js';
import { ApplicationsService } from './applications.service.js';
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

  @Get(':id/cv')
  async downloadCv(@Param('id', ParseIntPipe) id: number) {
    const { stream, fileName } = await this.applicationsService.getCv(id);
    return new StreamableFile(stream, {
      type: 'application/pdf',
      disposition: `attachment; filename="${fileName}"`,
    });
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
}
