import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { ProjectCronjob } from './project.service';
import { ProjectModule } from '../../module/project/project.module';

@Module({
  imports: [ProjectModule, ScheduleModule.forRoot()],
  providers: [ProjectCronjob],
})
export class ProjectSchedulerModule {}
