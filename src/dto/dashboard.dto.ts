import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose } from 'class-transformer';
import { ProjectEntity } from 'src/model/project.entity';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import { ProjectDto } from './project.dto';

@Exclude()
export class DashboardDto extends BaseDto {
  @Expose() activeProject: number;
  @Expose() dueProject: number;
  @Expose() wonProject: number;
  @Expose() lostProject: number;
  @Expose() projectByStatus: ProjectByStatusDtoDto[];
  @Expose() almostDueProject: number;
  @Expose() projects: ProjectDto[];
}

@Exclude()
export class ProjectByStatusDtoDto extends BaseDto {
  @Expose() count: number;
  @Expose() status: string;
}
