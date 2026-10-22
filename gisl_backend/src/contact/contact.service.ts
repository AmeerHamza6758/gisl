import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, Repository } from 'typeorm';
import { CreateContactEnquiryDto } from './dto/create-contact-enquiry.dto.js';
import { QueryContactEnquiriesDto } from './dto/query-contact-enquiries.dto.js';
import { UpdateContactEnquiryStatusDto } from './dto/update-contact-enquiry-status.dto.js';
import { ContactEnquiryEntity } from './entities/contact-enquiry.entity.js';

@Injectable()
export class ContactService {
  constructor(
    @InjectRepository(ContactEnquiryEntity)
    private readonly enquiryRepository: Repository<ContactEnquiryEntity>,
  ) {}

  async create(
    dto: CreateContactEnquiryDto,
  ): Promise<{ id: number; message: string }> {
    const enquiry = this.enquiryRepository.create(dto);
    const saved = await this.enquiryRepository.save(enquiry);
    // Only echo the id back to the public form — never the stored record
    return { id: saved.id, message: 'Your message has been received' };
  }

  async findAll(query: QueryContactEnquiriesDto) {
    const page = query.page ?? 1;
    const limit = query.limit ?? 20;
    const where: FindOptionsWhere<ContactEnquiryEntity> = {};

    if (query.status) {
      where.status = query.status;
    }

    if (query.reason) {
      where.reason = query.reason;
    }

    const [items, total] = await this.enquiryRepository.findAndCount({
      where,
      order: { createdAt: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });

    return {
      items,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: number): Promise<ContactEnquiryEntity> {
    const enquiry = await this.enquiryRepository.findOne({ where: { id } });

    if (!enquiry) {
      throw new NotFoundException(`Contact enquiry with ID ${id} not found`);
    }

    return enquiry;
  }

  async updateStatus(
    id: number,
    dto: UpdateContactEnquiryStatusDto,
  ): Promise<ContactEnquiryEntity> {
    const enquiry = await this.findOne(id);
    enquiry.status = dto.status;
    return await this.enquiryRepository.save(enquiry);
  }

  async remove(id: number): Promise<{ message: string }> {
    const enquiry = await this.findOne(id);
    await this.enquiryRepository.remove(enquiry);
    return { message: `Contact enquiry with ID ${id} deleted successfully` };
  }
}
