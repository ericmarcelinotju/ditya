import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional } from 'class-validator';
import { Exclude, Expose } from 'class-transformer';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import { ProjectEntity } from 'src/model/project.entity';

export class PostProjectDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Project Code' })
  code: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project name' })
  name: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project status' })
  status: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project source' })
  source: string;
}

export class PutProjectDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Company ID' })
  id: string;

  @IsOptional()
  @ApiProperty({ description: 'Project Code' })
  code: string;

  @IsOptional()
  @ApiProperty({ description: 'Project name' })
  name: string;

  @IsOptional()
  @ApiProperty({ description: 'Project status' })
  status: string;

  @IsOptional()
  @ApiProperty({ description: 'Project source' })
  source: string;
}

export class GetProjectDto extends PagingRequest { }

@Exclude()
export class ProjectDto extends BaseDto {
  constructor(entity: ProjectEntity) {
    super();

    this.id = entity.id;
    this.name = entity.name;
    this.code = entity.code;
    this.status = entity.status;
    this.source = entity.source;
    this.createdAt = entity.createdAt;
    this.updatedAt = entity.updatedAt;
  }

  @Expose() id: string;
  @Expose() code: string;
  @Expose() name: string;
  @Expose() status: string;
  @Expose() source: string;
  @Expose() createdAt: Date;
  @Expose() updatedAt: Date;
}

export const dto2entity = async (
  dto: PostProjectDto | PutProjectDto,
): Promise<ProjectEntity> => {
  const entity = new ProjectEntity();
  entity.name = dto.name;
  entity.code = dto.code;
  entity.status = dto.status;
  entity.source = dto.source;

  return entity;
};
