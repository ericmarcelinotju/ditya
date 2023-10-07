import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional } from 'class-validator';
import { Exclude, Expose } from 'class-transformer';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import * as dateUtils from 'src/utils/date';
import { ProjectDto } from './project.dto';
import { ProjectEntity } from 'src/model/project.entity';
import { ProjectUpdateEntity } from 'src/model/project-update.entity';
import { ProjectStatus } from 'src/constant/enum';
import { UserDto } from './user.dto';

export class PostProjectUpdateDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Project ID' })
  projectId: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project name' })
  status: ProjectStatus;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project date' })
  date: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project note' })
  note: string;
}

export class PutProjectUpdateDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Project ID' })
  projectId: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project name' })
  status: ProjectStatus;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project date' })
  date: number;

  @IsOptional()
  @ApiProperty({ description: 'Project note' })
  note: string;
}

export class GetProjectUpdateDto extends PagingRequest {
  @ApiProperty({ description: 'Update project' })
  projectId?: string;
}

@Exclude()
export class ProjectUpdateDto extends BaseDto {
  constructor(entity: ProjectUpdateEntity) {
    super();

    this.id = entity.id;
    this.status = entity.status;
    this.date = dateUtils.toString(entity.date);
    this.note = entity.note;
    if (entity.project) {
      this.project = new ProjectDto(entity.project);
    }
    if (entity.user) {
      this.user = new UserDto(entity.user);
    }
    this.created_at = dateUtils.toString(entity.created_at);
    this.updated_at = dateUtils.toString(entity.updated_at);
  }

  @Expose() id: string;
  @Expose() status: ProjectStatus;
  @Expose() description: string;
  @Expose() date: string;
  @Expose() note: string;
  @Expose() project: ProjectDto;
  @Expose() user: UserDto;
  @Expose() created_at: string;
  @Expose() updated_at: string;
}

export const dto2entity = async (
  dto: PostProjectUpdateDto | PutProjectUpdateDto,
): Promise<ProjectUpdateEntity> => {
  const entity = new ProjectUpdateEntity();
  entity.status = dto.status;
  if (dto.projectId) {
    entity.project = new ProjectEntity();
    entity.project.id = dto.projectId;
  }
  entity.date = new Date(dto.date);
  entity.note = dto.note;

  return entity;
};
