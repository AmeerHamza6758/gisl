import { Injectable, NotFoundException } from '@nestjs/common';
import { COUNTRIES, Country } from './countries.data.js';

@Injectable()
export class CountriesService {
  findAll(search?: string): readonly Country[] {
    const term = search?.trim().toLowerCase();

    if (!term) {
      return COUNTRIES;
    }

    return COUNTRIES.filter(
      (country) =>
        country.name.toLowerCase().includes(term) ||
        country.code.toLowerCase() === term,
    );
  }

  findOne(code: string): Country {
    const country = COUNTRIES.find((c) => c.code === code.toUpperCase());

    if (!country) {
      throw new NotFoundException(`Country with code ${code} not found`);
    }

    return country;
  }

  isValidCode(code: string): boolean {
    return COUNTRIES.some((c) => c.code === code.toUpperCase());
  }
}
