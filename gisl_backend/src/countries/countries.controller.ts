import { Controller, Get, Param, Query } from '@nestjs/common';
import { CountriesService } from './countries.service.js';

@Controller('countries')
export class CountriesController {
  constructor(private readonly countriesService: CountriesService) {}

  @Get()
  findAll(@Query('search') search?: string) {
    return this.countriesService.findAll(search);
  }

  @Get(':code')
  findOne(@Param('code') code: string) {
    return this.countriesService.findOne(code);
  }
}
