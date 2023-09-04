import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsOptional,
} from 'class-validator';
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

export class GetProjectCostDto extends PagingRequest { }

@Exclude()
export class ProjectCostDto extends BaseDto {
  constructor(entity: ProjectCostEntity) {
    super();

    this.id = entity.id;
    this.name = entity.name;
    this.project = entity.project;
    this.description = entity.description;
    this.date = entity.date;
    this.createdAt = dateUtils.toString(entity.createdAt);
    this.updatedAt = dateUtils.toString(entity.updatedAt);
  }

  @Expose() id: string;
  @Expose() project: ProjectDto;
  @Expose() name: string;
  @Expose() description: string;
  @Expose() date: string;
  @Expose() price: Decimal;
  @Expose() createdAt: string;
  @Expose() updatedAt: string;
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
  entity.date = dto.date;

  return entity;
};
