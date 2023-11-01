import { Module } from '@nestjs/common';
import { ProjectSchedulerModule } from './project/project.module';
import { NotificationSchedulerModule } from './notification/notification.module';

@Module({
  imports: [ProjectSchedulerModule, NotificationSchedulerModule],
})
export class SchedulerModule {}
