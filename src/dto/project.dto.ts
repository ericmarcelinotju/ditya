import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional } from 'class-validator';
import { Exclude, Expose } from 'class-transformer';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import { ProjectEntity } from 'src/model/project.entity';
import { UserDto } from './user.dto';
import { ClientDto } from './client.dto';
import { ClientEntity } from 'src/model/client.entity';
import { UserEntity } from 'src/model/user.entity';
import { ProjectStatus } from 'src/constant/enum';
import { ProjectUpdateDto } from './project-update.dto';
import { ProjectCostDto } from './project-cost.dto';
import { ProjectTaskDto } from './project-task.dto';
import { QuotationDto } from './quotation.dto';
import * as dateUtils from 'src/utils/date';
import * as dayjs from 'dayjs';
import Decimal from 'decimal.js';
import { formatCurrency } from 'src/utils/string';

export class PostProjectDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Project Code' })
  code: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project name' })
  name: string;

  @IsOptional()
  @ApiProperty({ description: 'Project description' })
  description: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project status' })
  status: ProjectStatus;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project source' })
  source: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project user' })
  userId: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project client' })
  clientId: string;

  @IsOptional()
  @ApiProperty({ description: 'Project Expired Date' })
  expiredAt: Date;

  @IsOptional()
  @ApiProperty({ description: 'Project value estimation' })
  estimate: number;

  @IsOptional()
  @ApiProperty({ description: 'Project priority' })
  priority: number;
}

export class PutProjectDto extends BaseDto {
  @IsOptional()
  @ApiProperty({ description: 'Project Code' })
  code: string;

  @IsOptional()
  @ApiProperty({ description: 'Project name' })
  name: string;

  @IsOptional()
  @ApiProperty({ description: 'Project description' })
  description: string;

  @IsOptional()
  @ApiProperty({ description: 'Project status' })
  status: ProjectStatus;

  @IsOptional()
  @ApiProperty({ description: 'Project source' })
  source: string;

  @IsOptional()
  @ApiProperty({ description: 'Project user' })
  userId: string;

  @IsOptional()
  @ApiProperty({ description: 'Project client' })
  clientId: string;

  @IsOptional()
  @ApiProperty({ description: 'Project Expired Date' })
  expiredAt: Date;

  @IsOptional()
  @ApiProperty({ description: 'Product value estimation' })
  estimate: number;

  @IsOptional()
  @ApiProperty({ description: 'Project priority' })
  priority: number;
}

export class CloseProjectDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Project status' })
  status: ProjectStatus;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project Close Reason' })
  reason: string;
}

export class GetProjectDto extends PagingRequest {
  @ApiProperty({ description: 'Project user' })
  userId?: string;

  @ApiProperty({ description: 'Project client' })
  clientId?: string;

  @ApiProperty({ description: 'Project expired' })
  isExpired?: boolean;

  @ApiProperty({ description: 'Project expired' })
  isClosed?: boolean;

  @ApiProperty({ description: 'Project expired' })
  expiredInDays?: number;
}

@Exclude()
export class ProjectDto extends BaseDto {
  constructor(entity: ProjectEntity) {
    super();
    this.id = entity.id;
    this.name = entity.name;
    this.code = entity.code;
    this.description = entity.description;
    this.status = entity.status;
    this.source = entity.source;

    if (entity.user) {
      this.userId = entity.user.id;
      this.user = new UserDto(entity.user);
    }

    if (entity.client) {
      this.clientId = entity.client.id;
      this.client = new ClientDto(entity.client);
    }

    if (entity.costs) {
      this.costs = [];
      for (let i = 0; i < entity.costs.length; i++) {
        this.costs.push(new ProjectCostDto(entity.costs[i]));
      }
    }

    if (entity.updates) {
      this.updates = [];
      for (let i = 0; i < entity.updates.length; i++) {
        this.updates.push(new ProjectUpdateDto(entity.updates[i]));
      }
    }

    if (entity.tasks) {
      this.tasks = [];
      for (let i = 0; i < entity.tasks.length; i++) {
        this.tasks.push(new ProjectTaskDto(entity.tasks[i]));
      }
    }

    if (entity.quotations) {
      this.quotations = [];
      for (let i = 0; i < entity.quotations.length; i++) {
        this.quotations.push(new QuotationDto(entity.quotations[i]));
      }
    }
    this.expiredAt = dateUtils.toString(entity.expiredAt);
    this.estimate = entity.estimate.toNumber();
    this.estimateFormat = formatCurrency(entity.estimate);
    this.priority = entity.priority;
    this.isExpired = false;
    if (entity.expiredAt) {
      const now = dayjs();
      if (now.isAfter(entity.expiredAt)) {
        this.isExpired = true;
      }
    }

    this.createdAt = dateUtils.toString(entity.createdAt);
    this.updatedAt = dateUtils.toString(entity.updatedAt);
  }

  @Expose() id: string;
  @Expose() code: string;
  @Expose() name: string;
  @Expose() description: string;
  @Expose() status: string;
  @Expose() source: string;
  @Expose() userId: string;
  @Expose() user: UserDto;
  @Expose() clientId: string;
  @Expose() client: ClientDto;
  @Expose() costs: ProjectCostDto[];
  @Expose() updates: ProjectUpdateDto[];
  @Expose() tasks: ProjectTaskDto[];
  @Expose() quotations: QuotationDto[];
  @Expose() expiredAt: string;
  @Expose() estimate: number;
  @Expose() estimateFormat: string;
  @Expose() priority: number;
  @Expose() isExpired: boolean;
  @Expose() createdAt: string;
  @Expose() updatedAt: string;
}

export const dto2entity = (
  dto: PostProjectDto | PutProjectDto,
): ProjectEntity => {
  const entity = new ProjectEntity();
  entity.code = dto.code;
  entity.name = dto.name;
  entity.description = dto.description;
  entity.status = dto.status;
  entity.source = dto.source;
  entity.expiredAt = dto.expiredAt;
  if (dto.estimate) {
    entity.estimate = new Decimal(dto.estimate);
  }
  entity.priority = dto.priority;

  entity.client = new ClientEntity();
  entity.client.id = dto.clientId;

  entity.user = new UserEntity();
  entity.user.id = dto.userId;

  return entity;
};
