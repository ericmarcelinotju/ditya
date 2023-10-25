import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';
import { Exclude, Expose } from 'class-transformer';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import * as dateUtils from 'src/utils/date';
import { VariantEntity } from 'src/model/variant.entity';
import { VariantCategoryEntity } from 'src/model/variant-category.entity';
import { VariantCategoryDto } from './variant-category.dto';

export class PostVariantDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Variant name' })
  name: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Variant code' })
  code: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Variant category' })
  categoryId: string;
}

export class PutVariantDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Variant name' })
  name?: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Variant code' })
  code: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Variant category' })
  categoryId: string;
}

export class GetVariantDto extends PagingRequest {}

export class ProductVariantDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Variant id' })
  id: string;
}

@Exclude()
export class VariantDto extends BaseDto {
  constructor(entity: VariantEntity) {
    super();

    this.id = entity.id;
    this.name = entity.name;
    if (entity.category)
      this.category = new VariantCategoryDto(entity.category);
    this.createdAt = entity.createdAt;
    this.updatedAt = entity.updatedAt;
    this.disable = false;
    this.code = entity.code;
  }

  @Expose() id: string;
  @Expose() name: string;
  @Expose() category: VariantCategoryDto;
  @Expose() code: string;
  @Expose() createdAt: Date;
  @Expose() updatedAt: Date;
  @Expose() disable: boolean;
}

export const dto2entity = async (
  dto: PostVariantDto | PutVariantDto,
): Promise<VariantEntity> => {
  const entity = new VariantEntity();
  entity.name = dto.name;
  entity.code = dto.code;
  if (dto.categoryId) {
    entity.category = new VariantCategoryEntity();
    entity.category.id = dto.categoryId;
  }
  return entity;
};
