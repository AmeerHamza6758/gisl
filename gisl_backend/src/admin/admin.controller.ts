import {
  Body,
  Controller,
  Delete,
  Get,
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
  getBackupAdmin() {
    return this.adminService.getBackupAdmin();
  }

  @Patch('status')
  updateStatus(@Body() dto: UpdateBackupAdminStatusDto) {
    return this.adminService.updateBackupAdminStatus(dto);
  }

  @Patch()
  updateBackupAdmin(@Body() dto: UpdateBackupAdminDto) {
    return this.adminService.updateBackupAdmin(dto);
  }

  @Delete()
  deleteBackupAdmin() {
    return this.adminService.deleteBackupAdmin();
  }
}
