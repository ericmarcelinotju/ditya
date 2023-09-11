import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional } from 'class-validator';
import { Exclude, Expose } from 'class-transformer';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import { DivisionEntity } from 'src/model/division.entity';
import * as dateUtils from 'src/utils/date';

export class PostDivisionDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Division code' })
  code: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Division name' })
  name: string;
}

export class PutDivisionDto extends BaseDto {
  @IsOptional()
  @ApiProperty({ description: 'Division code' })
  code?: string;

  @IsOptional()
  @ApiProperty({ description: 'Division name' })
  name?: string;
}

export class GetDivisionDto extends PagingRequest {}

@Exclude()
export class DivisionDto extends BaseDto {
  constructor(entity: DivisionEntity) {
    super();

    this.id = entity.id;
    this.code = entity.code;
    this.name = entity.name;
    this.created_at = dateUtils.toString(entity.created_at);
    this.updated_at = dateUtils.toString(entity.updated_at);
  }

  @Expose() id: string;
  @Expose() code: string;
  @Expose() name: string;
  @Expose() created_at: string;
  @Expose() updated_at: string;
}

export const dto2entity = async (
  dto: PostDivisionDto | PutDivisionDto,
): Promise<DivisionEntity> => {
  const entity = new DivisionEntity();
  entity.code = dto.code;
  entity.name = dto.name;

  return entity;
};
