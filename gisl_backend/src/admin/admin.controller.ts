import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { SuperAdminOnly } from '../common/decorators/super-admin.decorator.js';
import { AdminService } from './admin.service.js';
import { CreateBackupAdminDto } from './dto/create-backup-admin.dto.js';
import { UpdateBackupAdminDto } from './dto/update-backup-admin.dto.js';
import { UpdateBackupAdminStatusDto } from './dto/update-backup-admin-status.dto.js';

@SuperAdminOnly()
@Controller('admin/backup')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Post()
  createBackupAdmin(@Body() dto: CreateBackupAdminDto) {
    return this.adminService.createBackupAdmin(dto);
  }

  @Get()
  getBackupAdmins() {
    return this.adminService.getBackupAdmins();
  }

  @Get(':id')
  getBackupAdminById(@Param('id', ParseIntPipe) id: number) {
    return this.adminService.getBackupAdminById(id);
  }

  @Patch('status')
  updateStatusLegacy(@Body() dto: UpdateBackupAdminStatusDto) {
    return this.adminService.updateBackupAdminStatusLegacy(dto);
  }

  @Patch(':id/status')
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBackupAdminStatusDto,
  ) {
    return this.adminService.updateBackupAdminStatus(id, dto);
  }

  @Patch(':id')
  updateBackupAdmin(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateBackupAdminDto,
  ) {
    return this.adminService.updateBackupAdmin(id, dto);
  }

  @Patch()
  updateBackupAdminLegacy(@Body() dto: UpdateBackupAdminDto) {
    return this.adminService.updateBackupAdminLegacy(dto);
  }

  @Delete(':id')
  deleteBackupAdmin(@Param('id', ParseIntPipe) id: number) {
    return this.adminService.deleteBackupAdmin(id);
  }

  @Delete()
  deleteBackupAdminLegacy() {
    return this.adminService.deleteBackupAdminLegacy();
  }
}
