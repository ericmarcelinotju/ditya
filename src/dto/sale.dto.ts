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
import { formatCurrency } from 'src/utils/string';
import Decimal from 'decimal.js';

export class PostSaleDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Sale code' })
  code: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Sale note' })
  note: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Sale total price' })
  totalPrice: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Sale Project' })
  projectId: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Sale Client' })
  clientId: string;
}

export class PutSaleDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Sale code' })
  code: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Sale note' })
  note: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Sale total price' })
  totalPrice: Decimal;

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
    this.code = entity.code;
    this.note = entity.note;
    this.total_price = formatCurrency(entity.total_price);
    if (entity.project) this.project = new ProjectDto(entity.project);
    if (entity.client) this.client = new ClientDto(entity.client);
    this.created_at = dateUtils.toString(entity.created_at);
    this.updated_at = dateUtils.toString(entity.updated_at);
  }

  @Expose() id: string;
  @Expose() note: string;
  @Expose() code: string;
  @Expose() total_price: string;
  @Expose() project: ProjectDto;
  @Expose() client: ClientDto;
  @Expose() created_at: string;
  @Expose() updated_at: string;
}

export const dto2entity = async (
  dto: PostSaleDto | PutSaleDto,
): Promise<SaleEntity> => {
  const entity = new SaleEntity();
  entity.code = dto.code;
  entity.note = dto.note;
  entity.project = new ProjectEntity();
  entity.project.id = dto.projectId;
  entity.client = new ClientEntity();
  entity.client.id = dto.clientId;
  entity.total_price = dto.totalPrice;

  return entity;
};
