import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose } from 'class-transformer';
import { IsNotEmpty, IsOptional } from 'class-validator';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import * as dateUtils from 'src/utils/date';
import { ProjectTaskEntity } from 'src/model/project-task.entity';
import { ProjectDto } from './project.dto';
import { ProjectEntity } from 'src/model/project.entity';
import { ProjectTaskType } from 'src/constant/enum';

export class PostProjectTaskDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Project Task name' })
  name: string;

  @IsOptional()
  @ApiProperty({ description: 'Project Task description' })
  description: string;

  @IsOptional()
  @ApiProperty({ description: 'Project Task date' })
  date?: number;

  @IsOptional()
  @ApiProperty({ description: 'Project Task attendee' })
  attendees: string[];

  @IsOptional()
  @ApiProperty({ description: 'Project Task picture' })
  picture: string;

  @IsOptional()
  @ApiProperty({ description: 'Project Task attachment' })
  attachment: string;

  @IsOptional()
  @ApiProperty({ description: 'Project Task is finish' })
  isFinish: boolean;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project Task date' })
  projectId: string;

  @IsOptional()
  @ApiProperty({ description: 'Project Task type' })
  type: ProjectTaskType;
}

export class PutProjectTaskDto extends BaseDto {
  @IsOptional()
  @ApiProperty({ description: 'Project Task date' })
  name: string;

  @IsOptional()
  @ApiProperty({ description: 'Project Task date' })
  description: string;

  @IsOptional()
  @ApiProperty({ description: 'Project Task date' })
  date?: number;

  @IsOptional()
  @ApiProperty({ description: 'Project Task date' })
  attendees: string[];

  @IsOptional()
  @ApiProperty({ description: 'Project Task date' })
  picture: string;

  @IsOptional()
  @ApiProperty({ description: 'Project Task date' })
  attachment: string;

  @IsOptional()
  @ApiProperty({ description: 'Project Task is finish' })
  isFinish: boolean;

  @IsOptional()
  @ApiProperty({ description: 'Project Task date' })
  projectId: string;

  @IsOptional()
  @ApiProperty({ description: 'Project Task type' })
  type: ProjectTaskType;
}

export class GetProjectTaskDto extends PagingRequest {
  @ApiProperty({ description: 'Project task user' })
  userId?: string;

  @ApiProperty({ description: 'Project task expire' })
  happendInDays?: number;

  @ApiProperty({ description: 'Project task by division' })
  divisionId?: string;
}

@Exclude()
export class ProjectTaskDto extends BaseDto {
  constructor(entity: ProjectTaskEntity) {
    super();

    this.id = entity.id;
    this.name = entity.name;
    this.description = entity.description;
    if (entity.date) {
      this.date = dateUtils.toString(entity.date);
    }
    this.attendees = entity.attendees;
    this.picture = entity.picture;
    this.attachment = entity.attachment;
    this.isFinish = entity.isFinish;
    if (entity.project) {
      this.project = new ProjectDto(entity.project);
    }
    this.type = entity.type;
    this.createdAt = dateUtils.toString(entity.createdAt);
    this.updatedAt = dateUtils.toString(entity.updatedAt);
  }

  @Expose() id: string;
  @Expose() name: string;
  @Expose() description: string;
  @Expose() date?: string;
  @Expose() attendees: string[];
  @Expose() picture?: string;
  @Expose() attachment?: string;
  @Expose() isFinish: boolean;
  @Expose() project: ProjectDto;
  @Expose() type: string;
  @Expose() createdAt: string;
  @Expose() updatedAt: string;
}

export const dto2entity = async (
  dto: PostProjectTaskDto | PutProjectTaskDto,
): Promise<ProjectTaskEntity> => {
  const entity = new ProjectTaskEntity();
  if (dto.date) {
    entity.date = new Date(dto.date);
  }
  entity.name = dto.name;
  entity.description = dto.description;
  entity.attendees = dto.attendees;
  entity.picture = dto.picture;
  entity.attachment = dto.attachment;
  entity.isFinish = dto.isFinish;
  entity.type = dto.type;

  if (dto.projectId) {
    entity.project = new ProjectEntity();
    entity.project.id = dto.projectId;
  }

  return entity;
};

@Exclude()
export class ProjectAttendeeDto extends BaseDto {
  @Expose() attendees: string[];
}
