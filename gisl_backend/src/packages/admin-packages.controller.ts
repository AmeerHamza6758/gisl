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
import { SuperAdminOnly } from '../common/decorators/super-admin.decorator.js';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard.js';
import { CreatePackageDto } from './dto/create-package.dto.js';
import { QueryPackagesDto } from './dto/query-packages.dto.js';
import { UpdatePackageDto } from './dto/update-package.dto.js';
import { PackagesService } from './packages.service.js';

@UseGuards(JwtAuthGuard)
@Controller('admin/packages')
export class AdminPackagesController {
  constructor(private readonly packagesService: PackagesService) {}

  @Get()
  findAll(@Query() query: QueryPackagesDto) {
    return this.packagesService.findAll(query.event);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.packagesService.findOne(id);
  }

  @Post()
  async create(@Body() dto: CreatePackageDto) {
    const data = await this.packagesService.create(dto);
    return { message: 'Package created successfully', data };
  }

  @Patch(':id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdatePackageDto) {
    const data = await this.packagesService.update(id, dto);
    return { message: 'Package updated successfully', data };
  }

  @SuperAdminOnly()
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.packagesService.remove(id);
  }
}
