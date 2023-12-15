import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose } from 'class-transformer';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import { ProjectDto } from './project.dto';
import { IsOptional } from 'class-validator';

export class GetDashboardDto extends PagingRequest {
  @IsOptional()
  @ApiProperty({ description: 'User role' })
  userId?: string;
}

@Exclude()
export class DashboardDto extends BaseDto {
  @Expose() activeProject: number;
  @Expose() dueProject: number;
  @Expose() wonProject: number;
  @Expose() lostProject: number;
  @Expose() projectByStatus: ProjectByStatusDto[];
  @Expose() projectBySource: ProjectBySourceDto[];
  @Expose() quotationByStatus: QuotationByStatusDto[];
  @Expose() almostDueProject: number;
  @Expose() projects: ProjectDto[];
}

@Exclude()
export class ProjectByStatusDto extends BaseDto {
  @Expose() count: number;
  @Expose() status: string;
}

@Exclude()
export class ProjectBySourceDto extends BaseDto {
  @Expose() status: string;
  @Expose() source: string;
  @Expose() projectStatus: ProjectByStatusDto[];
}

@Exclude()
export class QuotationByStatusDto extends BaseDto {
  @Expose() count: number;
  @Expose() status: string;
}
