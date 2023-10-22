import { Injectable, Logger } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import { ProjectStatus } from 'src/constant/enum';
import { ProjectService } from 'src/module/project/project.service';

@Injectable()
export class ProjectCronjob {
  private readonly logger = new Logger(ProjectCronjob.name);

  constructor(private readonly projectService: ProjectService) {}

  @Cron(CronExpression.EVERY_MINUTE)
  async updateProjectCron() {
    const result = await this.projectService.read({
      isExpired: false,
      isClosed: false,
    });
    const projectIds = [];
    result.data.forEach((element) => {
      projectIds.push(element.id);
    });
    await this.projectService.bulkUpdate(projectIds, {
      status: ProjectStatus.LOST,
    });
  }
}
