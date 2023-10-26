import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ProjectStatus } from 'src/constant/enum';
import { AuthDto } from 'src/dto/auth.dto';
import { DashboardDto } from 'src/dto/dashboard.dto';
import { ProjectEntity } from 'src/model/project.entity';
import { Repository } from 'typeorm';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(ProjectEntity)
    private projectRepository: Repository<ProjectEntity>,
  ) {}

  async read(user: AuthDto): Promise<DashboardDto> {
    const activeProject = [];
    let wonProject = 0;
    let lostProject = 0;
    let initiateProject = 0;
    let qualificationProject = 0;
    let leadProject = 0;
    let quotationProject = 0;

    const projects = await this.projectRepository.findBy({
      user: { id: user.id },
    });

    for (let i = 0; i < projects.length; i++) {
      if (projects[i].status == ProjectStatus.WIN) wonProject++;
      else if (projects[i].status == ProjectStatus.LOSE) lostProject++;
      else {
        activeProject.push(projects[i]);
        if (projects[i].status == ProjectStatus.INITIATE) initiateProject++;
        if (projects[i].status == ProjectStatus.QUALIFICATION)
          qualificationProject++;
        if (projects[i].status == ProjectStatus.LEAD) leadProject++;
        if (projects[i].status == ProjectStatus.QUOTATION) quotationProject++;
      }
    }

    const dashboardDto = new DashboardDto();
    dashboardDto.activeProject = activeProject.length;
    dashboardDto.wonProject = wonProject;
    dashboardDto.lostProject = lostProject;
    dashboardDto.initiateProject = initiateProject;
    dashboardDto.qualificationProject = qualificationProject;
    dashboardDto.leadProject = leadProject;
    dashboardDto.quotationProject = quotationProject;
    dashboardDto.projects = activeProject;

    return dashboardDto;
  }
}
