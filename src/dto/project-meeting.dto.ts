import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose } from 'class-transformer';
import { IsNotEmpty } from 'class-validator';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import { ProjectUpdateDto } from './project-update.dto';
import * as dateUtils from 'src/utils/date';
import { ProjectMeetingEntity } from 'src/model/project-meeting.entity';
import { ProjectUpdateEntity } from 'src/model/project-update.entity';

export class PostProjectMeetingDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Project Meeting date' })
  date: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project Meeting date' })
  subject: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project Meeting date' })
  attendee: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project Meeting date' })
  summary: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project Meeting date' })
  picture: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project Meeting date' })
  attachment: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project Meeting date' })
  projectUpdateId: string;
}

export class PutProjectMeetingDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Project Meeting date' })
  date: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project Meeting date' })
  subject: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project Meeting date' })
  attendee: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project Meeting date' })
  summary: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project Meeting date' })
  picture: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project Meeting date' })
  attachment: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project Meeting date' })
  projectUpdateId: string;
}

export class GetProjectMeetingDto extends PagingRequest {}

@Exclude()
export class ProjectMeetingDto extends BaseDto {
  constructor(entity: ProjectMeetingEntity) {
    super();
    this.id = entity.id;
    this.date = dateUtils.toString(entity.date);
    this.subject = entity.subject;
    this.attendee = entity.attendee;
    this.summary = entity.summary;
    this.picture = entity.picture;
    this.attachment = entity.attachment;
    if (entity.projectUpdate) {
      this.projectUpdate = new ProjectUpdateDto(entity.projectUpdate);
    }
    this.created_at = dateUtils.toString(entity.created_at);
    this.updated_at = dateUtils.toString(entity.updated_at);
  }

  @Expose() id: string;
  @Expose() date: string;
  @Expose() subject: string;
  @Expose() attendee: string;
  @Expose() summary: string;
  @Expose() picture: string;
  @Expose() attachment: string;
  @Expose() projectUpdate: ProjectUpdateDto;
  @Expose() created_at: string;
  @Expose() updated_at: string;
}

export const dto2entity = async (
  dto: PostProjectMeetingDto | PutProjectMeetingDto,
): Promise<ProjectMeetingEntity> => {
  const entity = new ProjectMeetingEntity();
  entity.date = new Date(dto.date);
  entity.subject = dto.subject;
  entity.attendee = dto.attendee;
  entity.summary = dto.summary;
  entity.picture = dto.picture;
  entity.attachment = dto.attachment;

  if (dto.projectUpdateId) {
    entity.projectUpdate = new ProjectUpdateEntity();
    entity.projectUpdate.id = dto.projectUpdateId;
  }

  return entity;
};
