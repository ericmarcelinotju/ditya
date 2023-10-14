import { BaseDto } from 'src/utils/dto';
import { IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose } from 'class-transformer';
import { PagingRequest } from 'src/utils/dto';
import { ProductCategoryEntity } from 'src/model/product-category.entity';
import Decimal from 'decimal.js';
import { ProductVariantDto } from './variant.dto';

export class PostProductCategoryDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Product category code' })
  code: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product category name' })
  name: string;

  @ApiProperty({ description: 'Product category description' })
  description: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product cost' })
  cost: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product price' })
  price: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product stock' })
  stock: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product Variants' })
  variants: ProductVariantDto[][];
}

export class PutProductCategoryDto extends BaseDto {
  @IsOptional()
  @ApiProperty({ description: 'Product category code' })
  code: string;

  @IsOptional()
  @ApiProperty({ description: 'Product category name' })
  name: string;

  @IsOptional()
  @ApiProperty({ description: 'Product category description' })
  description: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product Variants' })
  variants: ProductVariantDto[][];
}

export class GetProductCategoryDto extends PagingRequest {}

@Exclude()
export class ProductCategoryDto extends BaseDto {
  constructor(entity: ProductCategoryEntity) {
    super();

    this.id = entity.id;
    this.code = entity.code;
    this.name = entity.name;
    this.description = entity.description;
  }

  @Expose() id: string;
  @Expose() code: string;
  @Expose() name: string;
  @Expose() description: string;
  @Expose() created_at: Date;
  @Expose() updated_at: Date;
}

export const dto2entity = async (
  dto: PostProductCategoryDto | PutProductCategoryDto,
): Promise<ProductCategoryEntity> => {
  const entity = new ProductCategoryEntity();
  entity.name = dto.name;
  entity.code = dto.code;
  entity.description = dto.description;

  return entity;
};
