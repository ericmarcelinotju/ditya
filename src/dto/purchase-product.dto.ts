import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional } from 'class-validator';
import { Exclude, Expose } from 'class-transformer';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import * as dateUtils from 'src/utils/date';
import { ProductDto } from './product.dto';
import { ProductEntity } from 'src/model/product.entity';
import { PurchaseProductEntity } from 'src/model/purchase-product.entity';
import Decimal from 'decimal.js';

export class PostPurchaseProductDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Purchase Price' })
  price: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Purchase Quantity' })
  quantity: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Purchase Product' })
  productId: string;
}

export class PutPurchaseProductDto extends BaseDto {
  @IsOptional()
  @ApiProperty({ description: 'Purchase Price' })
  price: number;

  @IsOptional()
  @ApiProperty({ description: 'Purchase Quantity' })
  quantity: number;

  @IsOptional()
  @ApiProperty({ description: 'Purchase Product' })
  productId: string;
}

@Exclude()
export class PurchaseProductDto extends BaseDto {
  constructor(entity: PurchaseProductEntity) {
    super();
    this.id = entity.id;
    this.price = entity.price.toNumber();
    this.quantity = entity.quantity;

    if (entity.product) {
      this.productId = entity.product.id;
      this.product = new ProductDto(entity.product);
    }

    this.createdAt = dateUtils.toString(entity.createdAt);
    this.updatedAt = dateUtils.toString(entity.updatedAt);
  }

  @Expose() id: string;
  @Expose() price: number;
  @Expose() quantity: number;
  @Expose() productId: string;
  @Expose() product: ProductDto;
  @Expose() createdAt: string;
  @Expose() updatedAt: string;
}

export const dto2entity = (
  dto: PostPurchaseProductDto | PutPurchaseProductDto,
): PurchaseProductEntity => {
  const entity = new PurchaseProductEntity();
  entity.price = new Decimal(dto.price);
  entity.quantity = dto.quantity;

  entity.product = new ProductEntity();
  entity.product.id = dto.productId;

  return entity;
};
