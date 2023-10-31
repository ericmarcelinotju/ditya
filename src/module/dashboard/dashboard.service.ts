import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ProjectStatus } from 'src/constant/enum';
import {
  DashboardDto,
  ProjectBySourceDto,
  ProjectByStatusDto,
} from 'src/dto/dashboard.dto';
import { ProjectDto } from 'src/dto/project.dto';
import { UserDto } from 'src/dto/user.dto';
import { ProjectEntity } from 'src/model/project.entity';
import { In, Not, Repository } from 'typeorm';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(ProjectEntity)
    private projectRepository: Repository<ProjectEntity>,
  ) {}

  async read(user: UserDto): Promise<DashboardDto> {
    const almostDueProject = 0;

    const projects = await this.projectRepository.query(
      'SELECT count(status),status FROM project GROUP BY status',
    );

    const projectBySources = await this.projectRepository.query(
      'SELECT q.source, JSON_AGG(q.*) as status FROM (SELECT p.source, p.status, COUNT(p.status) FROM project p GROUP BY p.source, p.status) q GROUP BY q.source',
    );
    const activeProjects = await this.projectRepository.find({
      where: {
        status: In([
          ProjectStatus.INITIATE,
          ProjectStatus.QUALIFICATION,
          ProjectStatus.LEAD,
          ProjectStatus.QUOTATION,
        ]),
      },
    });
    const activeProjectDtos = [];
    activeProjects.forEach((project) => {
      activeProjectDtos.push(new ProjectDto(project));
    });

    const dashboardDto = new DashboardDto();
    dashboardDto.activeProject = activeProjects.length;
    dashboardDto.projectByStatus = projects;
    dashboardDto.almostDueProject = almostDueProject;
    dashboardDto.projectBySource = projectBySources;
    dashboardDto.projects = activeProjectDtos;

    return dashboardDto;
  }
}
