import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { Projectjob } from './project.job';
import { ProjectModule } from '../../module/project/project.module';

@Module({
  imports: [ProjectModule, ScheduleModule.forRoot()],
  providers: [Projectjob],
})
export class ProjectSchedulerModule {}
