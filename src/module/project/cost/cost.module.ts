import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProjectCostController } from './cost.controller';
import { ProjectCostService } from './cost.service';
import { ProjectEntity } from 'src/model/project.entity';
import { ProjectCostEntity } from 'src/model/project-cost.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ProjectEntity, ProjectCostEntity])],
  controllers: [ProjectCostController],
  providers: [ProjectCostService],
  exports: [ProjectCostService],
})
export class ProjectCostModule {}
