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
  price: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Purchase Quantity' })
  quantity: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Purchase Product' })
  product_id: string;
}

export class PutPurchaseProductDto extends BaseDto {
  @IsOptional()
  @ApiProperty({ description: 'Purchase Price' })
  price: Decimal;

  @IsOptional()
  @ApiProperty({ description: 'Purchase Quantity' })
  quantity: number;

  @IsOptional()
  @ApiProperty({ description: 'Purchase Product' })
  product_id: string;
}

export class GetPurchaseProductDto extends PagingRequest {
  @ApiProperty({ description: 'Purchase user' })
  user_id?: string;

  @ApiProperty({ description: 'Purchase client' })
  client_id?: string;

  @ApiProperty({ description: 'Purchase expired' })
  isExpired?: boolean;

  @ApiProperty({ description: 'Purchase expired' })
  isClosed?: boolean;
}

@Exclude()
export class PurchaseProductDto extends BaseDto {
  constructor(entity: PurchaseProductEntity) {
    super();
    this.id = entity.id;
    this.price = entity.price;
    this.quantity = entity.quantity;

    if (entity.product) {
      this.product_id = entity.product.id;
    }

    this.createdAt = dateUtils.toString(entity.createdAt);
    this.updatedAt = dateUtils.toString(entity.updatedAt);
  }

  @Expose() id: string;
  @Expose() price: Decimal;
  @Expose() quantity: number;
  @Expose() product_id: string;
  @Expose() product: ProductDto;
  @Expose() createdAt: string;
  @Expose() updatedAt: string;
}

export const dto2entity = (
  dto: PostPurchaseProductDto | PutPurchaseProductDto,
): PurchaseProductEntity => {
  const entity = new PurchaseProductEntity();
  entity.price = dto.price;
  entity.quantity = dto.quantity;

  entity.product = new ProductEntity();
  entity.product.id = dto.product_id;

  return entity;
};
