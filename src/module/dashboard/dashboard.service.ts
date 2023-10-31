import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ProjectStatus } from 'src/constant/enum';
import { DashboardDto } from 'src/dto/dashboard.dto';
import { UserDto } from 'src/dto/user.dto';
import { ProjectEntity } from 'src/model/project.entity';
import { Repository } from 'typeorm';

@Injectable()
export class DashboardService {
  constructor(
    @InjectRepository(ProjectEntity)
    private projectRepository: Repository<ProjectEntity>,
  ) {}

  async read(user: UserDto): Promise<DashboardDto> {
    const activeProject = [];
    let wonProject = 0;
    let lostProject = 0;
    let initiateProject = 0;
    let qualificationProject = 0;
    let leadProject = 0;
    let quotationProject = 0;
    let almostDueProject = 0;

    const projects = await this.projectRepository.find({
      where: { user: { id: user.id } },
      relations: ['user', 'client'],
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
        // 2 minggu (60 detik x 60 menit x 24 jam x 14 hari x 1000)
        if (new Date().getTime() - projects[i].expiredAt.getTime() > 1209600000)
          almostDueProject++;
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
    dashboardDto.almostDueProject = almostDueProject;
    dashboardDto.projects = activeProject;

    return dashboardDto;
  }
}
