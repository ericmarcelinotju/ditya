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
import { ProjectMeetingEntity } from 'src/model/project-meeting.entity';
import { ProjectMeetingController } from './meeting/meeting.controller';
import { ProjectMeetingService } from './meeting/meeting.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ProjectEntity,
      ProjectCostEntity,
      ProjectUpdateEntity,
      ProjectMeetingEntity,
    ]),
  ],
  controllers: [
    ProjectController,
    ProjectCostController,
    ProjectUpdateController,
    ProjectMeetingController,
  ],
  providers: [
    ProjectService,
    ProjectCostService,
    ProjectUpdateService,
    ProjectMeetingService,
  ],
  exports: [
    ProjectService,
    ProjectCostService,
    ProjectUpdateService,
    ProjectMeetingService,
  ],
})
export class ProjectModule {}
