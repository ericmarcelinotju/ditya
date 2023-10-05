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
import { VariantDto } from './variant.dto';

export class PostProductDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Product code' })
  code: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product name' })
  name: string;

  @ApiProperty({ description: 'Product description' })
  stock: number;

  @ApiProperty({ description: 'Product purchase price' })
  cost: Decimal;

  @ApiProperty({ description: 'Product price list' })
  price: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product category' })
  categoryId: string;
}

export class PutProductDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Product code' })
  code: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product name' })
  name: string;

  @ApiProperty({ description: 'Product description' })
  stock: number;

  @ApiProperty({ description: 'Product purchase price' })
  cost: Decimal;

  @ApiProperty({ description: 'Product price list' })
  price: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product category' })
  categoryId: string;
}

export class GetProductDto extends PagingRequest {
  @ApiProperty({ description: 'Product category' })
  categoryCode?: string;
}

export class AddVariantDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Variants' })
  variants: string[];
}

@Exclude()
export class ProductDto extends BaseDto {
  constructor(entity: ProductEntity) {
    super();

    this.id = entity.id;
    this.code = entity.code;
    this.name = entity.name;
    this.description = entity.description;
    this.stock = entity.stock;
    this.cost = formatCurrency(entity.cost);
    this.price = formatCurrency(entity.price);
    if (entity.category) {
      this.category = entity.category;
    }
    const variants = [];
    if (entity.variants) {
      for (let i = 0; i < entity.variants.length; i++) {
        variants.push(new VariantDto(entity.variants[i]));
      }
    }
    this.variants = variants;
    this.created_at = dateUtils.toString(entity.created_at);
    this.updated_at = dateUtils.toString(entity.updated_at);
  }

  @Expose() id: string;
  @Expose() code: string;
  @Expose() name: string;
  @Expose() description: string;
  @Expose() stock: number;
  @Expose() price: string;
  @Expose() cost: string;
  @Expose() category: ProductCategoryDto;
  @Expose() variants: VariantDto[];
  @Expose() created_at: string;
  @Expose() updated_at: string;
}

export const dto2entity = (
  dto: PutProductDto | PostProductDto,
): ProductEntity => {
  const entity = new ProductEntity();
  entity.code = dto.code;
  entity.name = dto.name;
  entity.stock = dto.stock;
  entity.price = dto.price;
  entity.cost = dto.cost;
  if (dto.categoryId) {
    entity.category = new ProductCategoryEntity();
    entity.category.id = dto.categoryId;
  }
  return entity;
};
