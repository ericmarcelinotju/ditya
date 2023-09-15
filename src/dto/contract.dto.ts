import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional } from 'class-validator';
import { Exclude, Expose } from 'class-transformer';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import * as dateUtils from 'src/utils/date';
import { ContractEntity } from 'src/model/contract.entity';
import { ClientEntity } from 'src/model/client.entity';
import { ProjectEntity } from 'src/model/project.entity';

export class PostContractDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Division name' })
  code: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Division name' })
  date_from: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Division name' })
  date_to: string;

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
  date_from: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Division name' })
  date_to: string;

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
    this.date_from = dateUtils.toString(entity.date_from);
    this.date_to = dateUtils.toString(entity.date_to);
    this.client = entity.client;
    this.project = entity.project;
    this.contract = entity.contract;
    this.created_at = dateUtils.toString(entity.created_at);
    this.updated_at = dateUtils.toString(entity.updated_at);
  }

  @Expose() id: string;
  @Expose() code: string;
  @Expose() date_from: string;
  @Expose() date_to: string;
  @Expose() client: ClientEntity;
  @Expose() project: ProjectEntity;
  @Expose() contract: ContractEntity;
  @Expose() created_at: string;
  @Expose() updated_at: string;
}

export const dto2entity = async (
  dto: PostContractDto | PutContractDto,
): Promise<ContractEntity> => {
  const entity = new ContractEntity();
  entity.code = dto.code;
  entity.date_from = dateUtils.toDate(dto.date_from);
  entity.date_to = dateUtils.toDate(dto.date_to);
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
