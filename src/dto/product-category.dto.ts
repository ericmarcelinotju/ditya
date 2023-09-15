import { BaseDto } from 'src/utils/dto';
import { IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose } from 'class-transformer';
import { PagingRequest } from 'src/utils/dto';
import { ProductCategoryEntity } from 'src/model/product-category.entity';

export class PostProductCategoryDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Product category code' })
  code: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product category name' })
  name: string;

  @ApiProperty({ description: 'Product category description' })
  description: string;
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
