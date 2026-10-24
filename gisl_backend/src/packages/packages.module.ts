import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminPackagesController } from './admin-packages.controller.js';
import { EventPackageEntity } from './entities/event-package.entity.js';
import { EventEntity } from '../events/entities/event.entity.js';
import { PackagesController } from './packages.controller.js';
import { PackagesService } from './packages.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([EventPackageEntity, EventEntity])],
  controllers: [PackagesController, AdminPackagesController],
  providers: [PackagesService],
  exports: [PackagesService],
})
export class PackagesModule {}

