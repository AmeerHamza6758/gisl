import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ContactService } from './contact.service.js';
import { ContactController } from './contact.controller.js';
import { ContactEnquiryEntity } from './entities/contact-enquiry.entity.js';

@Module({
  imports: [TypeOrmModule.forFeature([ContactEnquiryEntity])],
  controllers: [ContactController],
  providers: [ContactService],
  exports: [ContactService],
})
export class ContactModule {}
