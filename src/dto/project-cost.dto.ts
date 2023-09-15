import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';
import { Exclude, Expose } from 'class-transformer';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import * as dateUtils from 'src/utils/date';
import { ProjectCostEntity } from 'src/model/project-cost.entity';
import Decimal from 'decimal.js';
import { ProjectDto } from './project.dto';
import { ProjectEntity } from 'src/model/project.entity';

export class PostProjectCostDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Project ID' })
  projectId: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project name' })
  name: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project description' })
  description: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project date' })
  date: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project price' })
  price: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project Handler' })
  userId: string;
}

export class PutProjectCostDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Project ID' })
  projectId: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project name' })
  name: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project description' })
  description: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project date' })
  date: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project price' })
  price: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project Handler' })
  userId: string;
}

export class GetProjectCostDto extends PagingRequest {
  @ApiProperty({ description: 'Update project' })
  projectId?: string;
}

@Exclude()
export class ProjectCostDto extends BaseDto {
  constructor(entity: ProjectCostEntity) {
    super();

    this.id = entity.id;
    this.name = entity.name;
    this.description = entity.description;
    this.date = dateUtils.toString(entity.date);
    this.project = new ProjectDto(entity.project);
    this.created_at = dateUtils.toString(entity.created_at);
    this.updated_at = dateUtils.toString(entity.updated_at);
  }

  @Expose() id: string;
  @Expose() project: ProjectDto;
  @Expose() name: string;
  @Expose() description: string;
  @Expose() date: string;
  @Expose() price: Decimal;
  @Expose() created_at: string;
  @Expose() updated_at: string;
}

export const dto2entity = async (
  dto: PostProjectCostDto | PutProjectCostDto,
): Promise<ProjectCostEntity> => {
  const entity = new ProjectCostEntity();
  entity.name = dto.name;
  if (dto.projectId) {
    entity.project = new ProjectEntity();
    entity.project.id = dto.projectId;
  }
  entity.description = dto.description;
  entity.date = dateUtils.toDate(dto.date);

  return entity;
};
