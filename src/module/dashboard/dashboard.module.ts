import { Module } from '@nestjs/common';
import { ProjectEntity } from 'src/model/project.entity';
import { QuotationEntity } from 'src/model/quotation.entity';
import { DashboardController } from './dashboard.controller';
import { DashboardService } from './dashboard.service';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([ProjectEntity, QuotationEntity])],
  controllers: [DashboardController],
  providers: [DashboardService],
  exports: [DashboardService],
})
export class DashboardModule {}
