import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional } from 'class-validator';
import { Exclude, Expose } from 'class-transformer';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import * as dateUtils from 'src/utils/date';
import { ContractEntity } from 'src/model/contract.entity';
import { ClientEntity } from 'src/model/client.entity';
import { ProjectEntity } from 'src/model/project.entity';
import Decimal from 'decimal.js';
import { ContractProductEntity } from 'src/model/contract-product.entity';
import { ProductEntity } from 'src/model/product.entity';
import { formatCurrency } from 'src/utils/string';
import { ContractDto } from './contract.dto';
import { ProductDto } from './product.dto';

export class PostContractProductDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Contract Price' })
  price: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Contract Product' })
  productId: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Contract Detail' })
  contractId: string;
}

export class PutContractProductDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Contract Price' })
  price: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Contract Product' })
  productId: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Contract Detail' })
  contractId: string;
}

export class GetContractProductDto extends PagingRequest {}

@Exclude()
export class ContractProductDto extends BaseDto {
  constructor(entity: ContractProductEntity) {
    super();

    this.id = entity.id;
    this.price = formatCurrency(entity.price);
    if (entity.product) {
      this.product = new ProductDto(entity.product);
    }

    if (entity.contract) {
      this.contract = new ContractDto(entity.contract);
    }
    this.createdAt = dateUtils.toString(entity.createdAt);
    this.updatedAt = dateUtils.toString(entity.updatedAt);
  }

  @Expose() id: string;
  @Expose() price: string;
  @Expose() product: ProductDto;
  @Expose() contract: ContractDto;
  @Expose() createdAt: string;
  @Expose() updatedAt: string;
}

export const dto2entity = async (
  dto: PostContractProductDto | PutContractProductDto,
): Promise<ContractProductEntity> => {
  const entity = new ContractProductEntity();
  entity.price = dto.price;
  if (dto.productId) {
    entity.product = new ProductEntity();
    entity.product.id = dto.productId;
  }
  if (dto.contractId) {
    entity.contract = new ContractEntity();
    entity.contract.id = dto.contractId;
  }
  return entity;
};
