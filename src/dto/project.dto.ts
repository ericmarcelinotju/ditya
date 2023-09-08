import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional } from 'class-validator';
import { Exclude, Expose } from 'class-transformer';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import { ProjectEntity } from 'src/model/project.entity';
import { UserDto } from './user.dto';
import { ClientDto } from './client.dto';
import { ClientEntity } from 'src/model/client.entity';
import { UserEntity } from 'src/model/user.entity';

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

  @IsNotEmpty()
  @ApiProperty({ description: 'Project user' })
  userId: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project client' })
  clientId: string;
}

export class PutProjectDto extends BaseDto {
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

  @IsOptional()
  @ApiProperty({ description: 'Project user' })
  userId: string;

  @IsOptional()
  @ApiProperty({ description: 'Project client' })
  clientId: string;
}

export class GetProjectDto extends PagingRequest {
  @ApiProperty({ description: 'Project user' })
  userId?: string;

  @ApiProperty({ description: 'Project client' })
  clientId?: string;
}

@Exclude()
export class ProjectDto extends BaseDto {
  constructor(entity: ProjectEntity) {
    super();

    this.id = entity.id;
    this.name = entity.name;
    this.code = entity.code;
    this.status = entity.status;
    this.source = entity.source;

    if (entity.user) {
      this.user = new UserDto(entity.user);
    }

    if (entity.client) {
      this.client = new ClientDto(entity.client);
    }

    this.createdAt = entity.createdAt;
    this.updatedAt = entity.updatedAt;
  }

  @Expose() id: string;
  @Expose() code: string;
  @Expose() name: string;
  @Expose() status: string;
  @Expose() source: string;
  @Expose() user: UserDto;
  @Expose() client: ClientDto;
  @Expose() createdAt: Date;
  @Expose() updatedAt: Date;
}

export const dto2entity = (
  dto: PostProjectDto | PutProjectDto,
): ProjectEntity => {
  const entity = new ProjectEntity();
  entity.name = dto.name;
  entity.code = dto.code;
  entity.status = dto.status;
  entity.source = dto.source;

  entity.client = new ClientEntity();
  entity.client.id = dto.clientId;

  entity.user = new UserEntity();
  entity.user.id = dto.userId;

  return entity;
};
