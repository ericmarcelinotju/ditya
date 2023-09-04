import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional } from 'class-validator';
import { Exclude, Expose } from 'class-transformer';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import { SaleEntity } from 'src/model/sale.entity';
import * as dateUtils from 'src/utils/date';
import { ClientEntity } from 'src/model/client.entity';
import { ProjectDto } from './project.dto';
import { ClientDto } from './client.dto';
import { ProjectEntity } from 'src/model/project.entity';

export class PostSaleDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Sale name' })
  name: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Sale Code' })
  code: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Sale Project' })
  projectId: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Sale Client' })
  clientId: string;
}

export class PutSaleDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Sale ID' })
  id: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Sale name' })
  name: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Sale Code' })
  code: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Sale Project' })
  projectId: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Sale Client' })
  clientId: string;
}

export class GetSaleDto extends PagingRequest {}

@Exclude()
export class SaleDto extends BaseDto {
  constructor(entity: SaleEntity) {
    super();

    this.id = entity.id;
    this.name = entity.name;
    this.code = entity.code;
    this.project = entity.project;
    this.client = entity.client;
    this.createdAt = dateUtils.toString(entity.createdAt);
    this.updatedAt = dateUtils.toString(entity.updatedAt);
  }

  @Expose() id: string;
  @Expose() name: string;
  @Expose() code: string;
  @Expose() project: ProjectDto;
  @Expose() client: ClientDto;
  @Expose() createdAt: string;
  @Expose() updatedAt: string;
}

export const dto2entity = async (
  dto: PostSaleDto | PutSaleDto,
): Promise<SaleEntity> => {
  const entity = new SaleEntity();
  entity.name = dto.name;
  entity.code = dto.code;
  entity.project = new ProjectEntity();
  entity.project.id = dto.projectId;
  entity.client = new ClientEntity();
  entity.client.id = dto.clientId;

  return entity;
};
