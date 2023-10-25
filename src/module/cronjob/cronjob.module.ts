import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { ProjectCronjob } from './project-cronjob';
import { ProjectModule } from '../project/project.module';

@Module({
  imports: [ProjectModule, ScheduleModule.forRoot()],
  providers: [ProjectCronjob],
})
export class CronjobModule {}
