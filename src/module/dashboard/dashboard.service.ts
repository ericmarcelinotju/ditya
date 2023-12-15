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
import { QuotationEntity } from 'src/model/quotation.entity';
import { FindOptionsWhere, In, Not, Repository } from 'typeorm';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(ProjectEntity)
    private projectRepository: Repository<ProjectEntity>,
    @InjectRepository(QuotationEntity)
    private quotationRepository: Repository<QuotationEntity>,
  ) {}

  async read(user: UserDto, dto: GetDashboardDto): Promise<DashboardDto> {
    const almostDueProject = 0;

    let queryProjects = 'SELECT count(status),status FROM project p';
    let queryProjectBySource =
      'SELECT q.source, JSON_AGG(q.*) as status FROM (SELECT p.source, p.status, COUNT(p.status) FROM project p ';
    let queryQuotations = 'SELECT count(status),status FROM quotation q';
    if (user.role.isManager) {
      if (dto.userId) {
        queryProjects = queryProjects.concat(
          ` WHERE p."userId" = '${dto.userId}'`,
        );
        queryProjectBySource = queryProjectBySource.concat(
          ` WHERE p."userId" = '${dto.userId}'`,
        );
        queryQuotations = queryQuotations.concat(
          ` WHERE q."userId" = '${dto.userId}'`,
        );
      } else if (user.division) {
        queryProjects = queryProjects.concat(
          ` JOIN "user" u ON u.id = p."userId" WHERE u."divisionId" = '${user.division.id}'`,
        );
        queryProjectBySource = queryProjectBySource.concat(
          ` JOIN "user" u ON u.id = p."userId" WHERE u."divisionId" = '${user.division.id}'`,
        );
        queryQuotations = queryQuotations.concat(
          ` JOIN "user" u ON u.id = q."userId" WHERE u."divisionId" = '${user.division.id}'`,
        );
      }
    }
    const projects = await this.projectRepository.query(
      queryProjects.concat(' GROUP BY status'),
    );
    const projectBySources = await this.projectRepository.query(
      queryProjectBySource.concat(
        'GROUP BY p.source, p.status) q GROUP BY q.source',
      ),
    );
    const quotations = await this.quotationRepository.query(
      queryQuotations.concat(' GROUP BY q.status'),
    );

    const activeProjectConditions: FindOptionsWhere<ProjectEntity> = {
      status: In([
        ProjectStatus.INITIATE,
        ProjectStatus.QUALIFICATION,
        ProjectStatus.LEAD,
        ProjectStatus.QUOTATION,
      ]),
    };

    if (user.role.isManager) {
      if (dto.userId) {
        activeProjectConditions.user = { id: dto.userId };
      } else if (user.division) {
        activeProjectConditions.user = { division: { id: user.division.id } };
      }
    } else {
      activeProjectConditions.user = { id: user.id };
    }

    const activeProjects = await this.projectRepository.find({
      where: activeProjectConditions,
      relations: ['client', 'user'],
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
    dashboardDto.quotationByStatus = quotations;

    return dashboardDto;
  }
}
