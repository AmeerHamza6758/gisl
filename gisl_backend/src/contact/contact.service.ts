import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, Repository } from 'typeorm';
import { CreateContactEnquiryDto } from './dto/create-contact-enquiry.dto.js';
import { QueryContactEnquiriesDto } from './dto/query-contact-enquiries.dto.js';
import { UpdateContactEnquiryStatusDto } from './dto/update-contact-enquiry-status.dto.js';
import { ContactEnquiryEntity, EnquiryReason } from './entities/contact-enquiry.entity.js';
import { MailService } from '../mail/mail.service.js';
import { COUNTRIES } from '../countries/countries.data.js';

export const ENQUIRY_REASON_LABELS: Record<EnquiryReason, string> = {
  [EnquiryReason.GENERAL]: 'General Enquiry',
  [EnquiryReason.PROGRAMME_APPLICATION]: 'Programme Application',
  [EnquiryReason.PARTNERSHIP]: 'Partnership & Sponsorship',
  [EnquiryReason.PRESS]: 'Press & Media',
  [EnquiryReason.AMBASSADOR_PROGRAMME]: 'Ambassador Programme',
};

const getCountryName = (code: string): string =>
  COUNTRIES.find((c) => c.code === code.toUpperCase())?.name ?? code;

const formatDateTime = (date: Date): string =>
  date.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

@Injectable()
export class ContactService {
  private readonly logger = new Logger(ContactService.name);
  private readonly websiteUrl: string;

  constructor(
    @InjectRepository(ContactEnquiryEntity)
    private readonly enquiryRepository: Repository<ContactEnquiryEntity>,
    private readonly mailService: MailService,
    config: ConfigService,
  ) {
    this.websiteUrl = (config.get<string>('app.frontendUrl') ?? '').replace(/\/+$/, '');
  }

  async create(
    dto: CreateContactEnquiryDto,
  ): Promise<{ id: number; message: string }> {
    const enquiry = this.enquiryRepository.create({
      fullName: dto.fullName,
      email: dto.email,
      countryCode: dto.countryCode,
      reason: dto.reason,
      message: dto.message,
    });
    const saved = await this.enquiryRepository.save(enquiry);

    const subject =
      dto.subject?.trim() || ENQUIRY_REASON_LABELS[saved.reason] || 'General Enquiry';
    const reference = `#ENQ-${String(saved.id).padStart(5, '0')}`;

    await this.mailService.sendSafely(
      'contact-enquiry-received',
      saved.email,
      {
        fullName: saved.fullName,
        email: saved.email,
        subject,
        reference,
        country: getCountryName(saved.countryCode),
        submittedAt: formatDateTime(saved.createdAt ?? new Date()),
        websiteUrl: this.websiteUrl,
      },
      { dedupeKey: `contact-enquiry:${saved.id}` },
    );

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
