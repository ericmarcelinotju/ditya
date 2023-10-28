import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { ProjectStatus } from 'src/constant/enum';
import { ProjectService } from 'src/module/project/project.service';
import { ProjectUpdateService } from 'src/module/project/update/update.service';

@Injectable()
export class ProjectCronjob {
  private readonly logger = new Logger(ProjectCronjob.name);

  constructor(
    private readonly projectService: ProjectService,
    private readonly projectUpdateService: ProjectUpdateService,
  ) {}

  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  async updateProjectCron() {
    const result = await this.projectService.read({
      isExpired: true,
      isClosed: false,
    });
    const currentDate = new Date();
    const projectIds = [];
    result.data.forEach((element) => {
      projectIds.push(element.id);
      this.projectUpdateService.create({
        date: currentDate.getSeconds(),
        note: 'Expired',
        projectId: element.id,
        status: ProjectStatus.LOST,
      });
    });
    await this.projectService.bulkUpdate(projectIds, {
      status: ProjectStatus.LOST,
    });
  }
}
