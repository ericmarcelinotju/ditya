import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';
import { Exclude, Expose } from 'class-transformer';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import * as dateUtils from 'src/utils/date';
import { VariantCategoryEntity } from 'src/model/variant-category.entity';
import { VariantDto } from './variant.dto';

export class PostVariantCategoryDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Variant Category name' })
  name: string;
}

export class PutVariantCategoryDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Variant Category name' })
  name?: string;
}

export class GetVariantCategoryDto extends PagingRequest {}

@Exclude()
export class VariantCategoryDto extends BaseDto {
  constructor(entity: VariantCategoryEntity) {
    super();

    this.id = entity.id;
    this.name = entity.name;
    this.createdAt = dateUtils.toString(entity.createdAt);
    this.updatedAt = dateUtils.toString(entity.updatedAt);
    const variants = [];
    if (entity.variants) {
      for (let i = 0; i < entity.variants.length; i++) {
        const variant = new VariantDto(entity.variants[i]);
        variants.push(variant);
      }
    }
    this.variant = variants;
  }

  @Expose() id: string;
  @Expose() name: string;
  @Expose() createdAt: string;
  @Expose() updatedAt: string;
  @Expose() variant: VariantDto[];
}

export const dto2entity = async (
  dto: PostVariantCategoryDto | PutVariantCategoryDto,
): Promise<VariantCategoryEntity> => {
  const entity = new VariantCategoryEntity();
  entity.name = dto.name;

  return entity;
};
