import { Module } from '@nestjs/common';
import { ProjectSchedulerModule } from './project/project.module';

@Module({
  imports: [ProjectSchedulerModule],
})
export class SchedulerModule {}
