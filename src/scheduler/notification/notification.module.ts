import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { NotificationJob } from './notification.job';
import { ProjectModule } from '../../module/project/project.module';
import { NotificationModule } from 'src/module/notification/notification.module';
import { UserModule } from 'src/module/user/user.module';

@Module({
  imports: [
    ProjectModule,
    NotificationModule,
    UserModule,
    ScheduleModule.forRoot(),
  ],
  providers: [NotificationJob],
})
export class NotificationSchedulerModule {}
