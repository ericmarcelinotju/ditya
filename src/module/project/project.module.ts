import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProjectController } from './project.controller';
import { ProjectService } from './project.service';
import { ProjectEntity } from 'src/model/project.entity';
import { ProjectCostEntity } from 'src/model/project-cost.entity';
import { ProjectCostController } from './cost/cost.controller';
import { ProjectCostService } from './cost/cost.service';
import { ProjectUpdateEntity } from 'src/model/project-update.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ProjectEntity,
      ProjectCostEntity,
      ProjectUpdateEntity,
    ]),
  ],
  controllers: [ProjectController, ProjectCostController],
  providers: [ProjectService, ProjectCostService],
  exports: [ProjectService, ProjectCostService],
})
export class ProjectModule {}
