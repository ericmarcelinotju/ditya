import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { ProjectStatus } from 'src/constant/enum';
import { dto2entity } from 'src/dto/user.dto';
import { NotificationEntity } from 'src/model/notification.entity';
import { UserEntity } from 'src/model/user.entity';
import { NotificationService } from 'src/module/notification/notification.service';
import { ProjectService } from 'src/module/project/project.service';
import { ProjectTaskService } from 'src/module/project/task/task.service';
import { ProjectUpdateService } from 'src/module/project/update/update.service';
import { UserService } from 'src/module/user/user.service';

@Injectable()
export class NotificationJob {
  private readonly logger = new Logger(NotificationJob.name);

  constructor(
    private readonly projectService: ProjectService,
    private readonly notificationService: NotificationService,
    private readonly taskService: ProjectTaskService,
  ) {}

  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  async updateProjectCron() {
    const result = await this.projectService.read({
      expiredInDays: 3,
    });
    const currentDate = new Date();
    const projectIds = [];
    result.data.forEach(async (element) => {
      projectIds.push(element.id);
      const userEntity = new UserEntity();
      userEntity.id = element.user_id;
      const notif = new NotificationEntity();
      notif.date = currentDate;
      notif.link = element.id;
      notif.read = false;
      notif.type = 'Project';
      notif.message = 'Project will be expired on ' + element.expiredAt;
      notif.title = 'Expire Notification';
      notif.user = userEntity;

      this.notificationService.create(notif);
    });
    const tasks = await this.taskService.read({
      happendInDays: 2,
    });
    this.logger.debug('task count:' + tasks.total_item);
    tasks.data.forEach(async (element) => {
      projectIds.push(element.id);
      const userEntity = new UserEntity();
      userEntity.id = element.project.user_id;
      const notif = new NotificationEntity();
      notif.date = currentDate;
      notif.link = element.id;
      notif.read = false;
      notif.type = 'Project';
      notif.message = 'You have ' + element.type + ' on ' + element.date;
      notif.title = element.type + ' Notification';
      notif.user = userEntity;

      this.notificationService.create(notif);
    });
  }
}
