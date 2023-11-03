import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional } from 'class-validator';
import { Exclude, Expose } from 'class-transformer';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import * as dateUtils from 'src/utils/date';
import { ContractEntity } from 'src/model/contract.entity';
import { ClientEntity } from 'src/model/client.entity';
import { ProjectEntity } from 'src/model/project.entity';
import { ClientDto } from './client.dto';
import { ProjectDto } from './project.dto';

export class PostContractDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Division name' })
  code: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Division name' })
  dateFrom: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Division name' })
  dateTo: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Division name' })
  content: string;

  @IsOptional()
  @ApiProperty({
    type: 'string',
    format: 'binary',
    description: 'contract attachment',
  })
  attachment?: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Division name' })
  clientId: string;

  @IsOptional()
  @ApiProperty({ description: 'Division name' })
  projectId: string;

  @IsOptional()
  @ApiProperty({ description: 'Division name' })
  contractId: string;
}

export class PutContractDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Division name' })
  code: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Division name' })
  dateFrom: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Division name' })
  dateTo: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Division name' })
  content: string;

  @IsOptional()
  @ApiProperty({
    type: 'string',
    format: 'binary',
    description: 'contract attachment',
  })
  attachment?: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Division name' })
  clientId: string;

  @IsOptional()
  @ApiProperty({ description: 'Division name' })
  projectId: string;

  @IsOptional()
  @ApiProperty({ description: 'Division name' })
  contractId: string;
}

export class GetContractDto extends PagingRequest {}

@Exclude()
export class ContractDto extends BaseDto {
  constructor(entity: ContractEntity) {
    super();

    this.id = entity.id;
    this.code = entity.code;
    this.dateFrom = dateUtils.toString(entity.dateFrom);
    this.dateTo = dateUtils.toString(entity.dateTo);
    this.content = entity.content;
    if (entity.client) {
      this.client = new ClientDto(entity.client);
    }
    if (entity.project) {
      this.project = new ProjectDto(entity.project);
    }
    if (entity.contract) {
      this.contract = new ContractDto(entity.contract);
    }
    this.attachment = entity.attachment;
    this.createdAt = dateUtils.toString(entity.createdAt);
    this.updatedAt = dateUtils.toString(entity.updatedAt);
  }

  @Expose() id: string;
  @Expose() code: string;
  @Expose() dateFrom: string;
  @Expose() dateTo: string;
  @Expose() content: string;
  @Expose() client: ClientDto;
  @Expose() project: ProjectDto;
  @Expose() contract: ContractDto;
  @Expose() attachment: string;
  @Expose() createdAt: string;
  @Expose() updatedAt: string;
}

export const dto2entity = async (
  dto: PostContractDto | PutContractDto,
): Promise<ContractEntity> => {
  const entity = new ContractEntity();
  entity.code = dto.code;
  entity.dateFrom = dateUtils.toDate(dto.dateFrom);
  entity.dateTo = dateUtils.toDate(dto.dateTo);
  entity.content = dto.content;
  if (dto.projectId) {
    entity.project = new ProjectEntity();
    entity.project.id = dto.projectId;
  }
  if (dto.clientId) {
    entity.client = new ClientEntity();
    entity.client.id = dto.clientId;
  }
  if (dto.contractId) {
    entity.contract = new ContractEntity();
    entity.contract.id = dto.contractId;
  }
  return entity;
};
