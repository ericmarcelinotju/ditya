import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional } from 'class-validator';
import { Exclude, Expose } from 'class-transformer';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import { PurchaseEntity } from 'src/model/purchase.entity';
import { UserDto } from './user.dto';
import * as dateUtils from 'src/utils/date';
import {
  PostPurchaseProductDto,
  PurchaseProductDto,
} from './purchase-product.dto';
import { PurchaseProductEntity } from 'src/model/purchase-product.entity';
import { ProductEntity } from 'src/model/product.entity';
import Decimal from 'decimal.js';

export class PostPurchaseDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Purchase Code' })
  code: string;

  @IsOptional()
  @ApiProperty({ description: 'Purchase note' })
  note: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Purchase vendor' })
  vendor: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Project date' })
  date: Date;

  @IsOptional()
  @ApiProperty({ description: 'Purchase note' })
  purchaseProducts: PostPurchaseProductDto[];
}

export class PutPurchaseDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Purchase Code' })
  code: string;

  @IsOptional()
  @ApiProperty({ description: 'Purchase note' })
  note: string;

  @IsOptional()
  @ApiProperty({ description: 'Purchase vendor' })
  vendor: string;

  @IsOptional()
  @ApiProperty({ description: 'Project date' })
  date: Date;

  @IsOptional()
  @ApiProperty({ description: 'Purchase note' })
  purchaseProducts: PostPurchaseProductDto[];
}

export class GetPurchaseDto extends PagingRequest {
  @ApiProperty({ description: 'Purchase code' })
  code?: string;

  @IsOptional()
  @ApiProperty({ description: 'Purchase vendor' })
  vendor: string;
}

@Exclude()
export class PurchaseDto extends BaseDto {
  constructor(entity: PurchaseEntity) {
    super();
    this.id = entity.id;
    this.note = entity.note;
    this.code = entity.code;
    this.vendor = entity.vendor;
    this.date = dateUtils.toString(entity.date);

    if (entity.purchaseProducts) {
      this.purchaseProducts = [];
      for (let i = 0; i < entity.purchaseProducts.length; i++) {
        this.purchaseProducts.push(
          new PurchaseProductDto(entity.purchaseProducts[i]),
        );
      }
    }
    this.date = dateUtils.toString(entity.date);
    this.createdAt = dateUtils.toString(entity.createdAt);
    this.updatedAt = dateUtils.toString(entity.updatedAt);
  }

  @Expose() id: string;
  @Expose() code: string;
  @Expose() note: string;
  @Expose() purchaseProducts: PurchaseProductDto[];
  @Expose() user_id: string;
  @Expose() user: UserDto;
  @Expose() date: string;
  @Expose() vendor: string;
  @Expose() createdAt: string;
  @Expose() updatedAt: string;
}

export const dto2entity = (
  dto: PostPurchaseDto | PutPurchaseDto,
): PurchaseEntity => {
  const entity = new PurchaseEntity();
  entity.code = dto.code;
  entity.note = dto.note;
  entity.vendor = dto.vendor;
  const purchaseProducts = [];
  if (dto.purchaseProducts) {
    for (let i = 0; i < dto.purchaseProducts.length; i++) {
      const purchaseProduct = new PurchaseProductEntity();
      purchaseProduct.price = new Decimal(dto.purchaseProducts[i].price);
      purchaseProduct.product = new ProductEntity();
      purchaseProduct.product.id = dto.purchaseProducts[i].productId;
      purchaseProduct.quantity = dto.purchaseProducts[i].quantity;
      purchaseProducts.push(purchaseProduct);
    }
  }
  entity.purchaseProducts = purchaseProducts;
  entity.date = dto.date;

  return entity;
};
