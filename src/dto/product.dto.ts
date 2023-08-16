import { IsNotEmpty, IsOptional } from 'class-validator';
import { Exclude, Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import Decimal from 'decimal.js';
import * as dateUtils from 'src/utils/date';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import { formatCurrency } from 'src/utils/string';
import { ProductEntity } from 'src/model/product.entity';
import { ProductCategoryDto } from './product-category.dto';
import { ProductCategoryEntity } from 'src/model/product-category.entity';
import { config } from 'src/config';

export class PostProductDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Product code' })
  code: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product name' })
  name: string;

  @ApiProperty({ description: 'Product description' })
  description: string;

  @ApiProperty({ description: 'Product purchase price' })
  purchasePrice: number;

  @ApiProperty({ description: 'Product price list' })
  listPrice: string;

  @ApiProperty({ description: 'Product unit of measurement' })
  uom: string;

  @IsOptional()
  @ApiProperty({
    type: 'string',
    format: 'binary',
    description: 'Movie image',
  })
  image: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product category' })
  categoryId: string;
}

export class PutProductDto extends BaseDto {
  @IsOptional()
  @ApiProperty({ description: 'Product code' })
  code?: string;

  @IsOptional()
  @ApiProperty({ description: 'Product name' })
  name?: string;

  @IsOptional()
  @ApiProperty({ description: 'Product description' })
  description?: string;

  @IsOptional()
  @ApiProperty({ description: 'Product purchase price' })
  purchasePrice?: number;

  @IsOptional()
  @ApiProperty({ description: 'Product price list' })
  listPrice?: string;

  @IsOptional()
  @ApiProperty({ description: 'Product unit of measurement' })
  uom?: string;

  @IsOptional()
  @ApiProperty({
    type: 'string',
    format: 'binary',
    description: 'Movie image',
  })
  image?: string;

  @IsOptional()
  @ApiProperty({ description: 'Product category' })
  categoryId?: string;
}

export class GetProductDto extends PagingRequest {
  @ApiProperty({ description: 'Product category' })
  categoryCode?: string;
}

@Exclude()
export class ProductDto extends BaseDto {
  constructor(entity: ProductEntity) {
    super();

    this.id = entity.id;
    this.code = entity.code;
    this.name = entity.name;
    this.description = entity.description;
    this.purchasePrice = formatCurrency(entity.purchasePrice);
    this.purchasePriceNumber = entity.purchasePrice.toNumber();
    this.listPrice = formatCurrency(entity.listPrice);
    this.listPriceNumber = entity.listPrice.toNumber();
    this.uom = entity.uom;
    if (entity.image && entity.image.length > 0) {
      this.image = `${config.baseUrl}/${entity.image}`;
      this.imagePath = entity.image;
    }
    if (entity.category) {
      this.category = entity.category;
    }
    this.createdAt = dateUtils.toString(entity.createdAt);
    this.updatedAt = dateUtils.toString(entity.updatedAt);
  }

  @Expose() id: string;
  @Expose() code: string;
  @Expose() name: string;
  @Expose() description: string;
  @Expose() purchasePrice: string;
  @Expose() purchasePriceNumber: number;
  @Expose() listPrice: string;
  @Expose() listPriceNumber: number;
  @Expose() uom: string;
  @Expose() image: string;
  @Expose() imagePath: string;
  @Expose() category: ProductCategoryDto;
  @Expose() createdAt: string;
  @Expose() updatedAt: string;
}

export const dto2entity = (
  dto: PutProductDto | PostProductDto,
): ProductEntity => {
  const entity = new ProductEntity();
  entity.code = dto.code;
  entity.name = dto.name;
  entity.description = dto.description;
  entity.image = dto.image;
  entity.uom = dto.uom;
  if (dto.purchasePrice) {
    entity.purchasePrice = new Decimal(dto.purchasePrice);
  }
  if (dto.listPrice) {
    entity.listPrice = new Decimal(dto.listPrice);
  }
  if (dto.categoryId) {
    entity.category = new ProductCategoryEntity();
    entity.category.id = dto.categoryId;
  }
  return entity;
};
