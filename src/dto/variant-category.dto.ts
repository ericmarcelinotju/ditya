import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';
import { Exclude, Expose } from 'class-transformer';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import * as dateUtils from 'src/utils/date';
import { VariantCategoryEntity } from 'src/model/variant-category.entity';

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
    this.created_at = dateUtils.toString(entity.created_at);
    this.updated_at = dateUtils.toString(entity.updated_at);
  }

  @Expose() id: string;
  @Expose() name: string;
  @Expose() created_at: string;
  @Expose() updated_at: string;
}

export const dto2entity = async (
  dto: PostVariantCategoryDto | PutVariantCategoryDto,
): Promise<VariantCategoryEntity> => {
  const entity = new VariantCategoryEntity();
  entity.name = dto.name;

  return entity;
};
