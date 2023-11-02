import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ProjectStatus } from 'src/constant/enum';
import {
  DashboardDto,
  GetDashboardDto,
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

  async read(user: UserDto, dto: GetDashboardDto): Promise<DashboardDto> {
    const almostDueProject = 0;

    let queryProjects = 'SELECT count(status),status FROM project p';

    let queryProjectBySource =
      'SELECT q.source, JSON_AGG(q.*) as status FROM (SELECT p.source, p.status, COUNT(p.status) FROM project p ';
    if (user.role.isManager && user.division) {
      if (dto.userId) {
        queryProjects = queryProjects.concat(
          ` WHERE p."userId" = '${dto.userId}'`,
        );
        queryProjectBySource = queryProjectBySource.concat(
          ` WHERE p."userId" = '${dto.userId}'`,
        );
      } else {
        queryProjects = queryProjects.concat(
          ` join "user" u on u.id = p."userId" WHERE u."divisionId" = '${user.division.id}'`,
        );
        queryProjectBySource = queryProjectBySource.concat(
          ` join "user" u on u.id = p."userId" WHERE u."divisionId" = '${user.division.id}'`,
        );
      }
    }

    const projects = await this.projectRepository.query(
      queryProjects.concat(' GROUP BY status'),
    );

    if (user.role.isManager) {
      if (dto.userId) {
        queryProjects = queryProjects.concat(
          ` WHERE p."userId" = '${dto.userId}'`,
        );
      } else {
        queryProjects = queryProjects.concat(
          ` join "user" u on u.id = p."userId" WHERE u."divisionId" = '${user.division.id}'`,
        );
      }
    }

    const projectBySources = await this.projectRepository.query(
      queryProjectBySource.concat(
        'GROUP BY p.source, p.status) q GROUP BY q.source',
      ),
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
