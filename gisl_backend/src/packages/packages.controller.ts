import { Controller, Get, Param, Query } from '@nestjs/common';
import { QueryPackagesDto } from './dto/query-packages.dto.js';
import { PackagesService } from './packages.service.js';

/** Public: packages shown on the website for an event */
@Controller('packages')
export class PackagesController {
  constructor(private readonly packagesService: PackagesService) {}

  @Get()
  findAll(@Query() query: QueryPackagesDto) {
    return this.packagesService.findPublic(query.event, query.eventId);
  }

  @Get(':slug')
  findOne(@Param('slug') slug: string, @Query() query: QueryPackagesDto) {
    return this.packagesService.findPublicBySlug(query.event, slug.toLowerCase());
  }
}
