import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProjectController } from './project.controller';
import { ProjectService } from './project.service';
import { ProjectEntity } from 'src/model/project.entity';
import { ProjectCostEntity } from 'src/model/project-cost.entity';
import { ProjectCostController } from './cost/cost.controller';
import { ProjectCostService } from './cost/cost.service';
import { ProjectUpdateEntity } from 'src/model/project-update.entity';
import { ProjectUpdateController } from './update/update.controller';
import { ProjectUpdateService } from './update/update.service';
import { ProjectTaskEntity } from 'src/model/project-task.entity';
import { ProjectTaskController } from './task/task.controller';
import { ProjectTaskService } from './task/task.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ProjectEntity,
      ProjectCostEntity,
      ProjectUpdateEntity,
      ProjectTaskEntity,
    ]),
  ],
  controllers: [
    ProjectController,
    ProjectCostController,
    ProjectUpdateController,
    ProjectTaskController,
  ],
  providers: [
    ProjectService,
    ProjectCostService,
    ProjectUpdateService,
    ProjectTaskService,
  ],
  exports: [
    ProjectService,
    ProjectCostService,
    ProjectUpdateService,
    ProjectTaskService,
  ],
})
export class ProjectModule {}
