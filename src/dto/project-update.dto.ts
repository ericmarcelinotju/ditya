import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
} from 'class-validator';
import { Exclude, Expose } from 'class-transformer';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import * as dateUtils from 'src/utils/date';
import { ProjectDto } from './project.dto';
import { ProjectEntity } from 'src/model/project.entity';
import { ProjectUpdateEntity } from 'src/model/project-update.entity';

export class PostProjectUpdateDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Project ID' })
  projectId: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project name' })
  status: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project date' })
  date: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project price' })
  note: string;

}

export class PutProjectUpdateDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'ID' })
  id: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project ID' })
  projectId: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project name' })
  status: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project date' })
  date: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project price' })
  note: string;

}

export class GetProjectUpdateDto extends PagingRequest { }

@Exclude()
export class ProjectUpdateDto extends BaseDto {
  constructor(entity: ProjectUpdateEntity) {
    super();

    this.id = entity.id;
    this.project = entity.project;
    this.status = entity.status;
    this.date = entity.date;
    this.note = entity.note;
    this.createdAt = dateUtils.toString(entity.createdAt);
    this.updatedAt = dateUtils.toString(entity.updatedAt);
  }

  @Expose() id: string;
  @Expose() project: ProjectDto;
  @Expose() status: string;
  @Expose() description: string;
  @Expose() date: string;
  @Expose() note: string;
  @Expose() createdAt: string;
  @Expose() updatedAt: string;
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
  entity.note = dto.note;
  entity.date = dto.date;

  return entity;
};
