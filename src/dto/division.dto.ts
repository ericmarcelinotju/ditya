import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsPhoneNumber,
} from 'class-validator';
import { Exclude, Expose } from 'class-transformer';
import { hash as bcrypt } from 'bcrypt';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import { RoleDto } from './role.dto';
import { DivisionEntity } from 'src/model/division.entity';
import { RoleEntity } from 'src/model/role.entity';
import * as dateUtils from 'src/utils/date';
import { IsSameAs } from 'src/decorator/match.decorator';
import { config } from 'src/config';

export class PostDivisionDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Division number' })
  number: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Division name' })
  name: string;
}

export class PutDivisionDto extends BaseDto {
  @IsOptional()
  @ApiProperty({ description: 'Division number' })
  number?: string;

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
    this.number = entity.number;
    this.name = entity.name;
    this.createdAt = dateUtils.toString(entity.createdAt);
    this.updatedAt = dateUtils.toString(entity.updatedAt);
  }

  @Expose() id: string;
  @Expose() number: string;
  @Expose() name: string;
  @Expose() createdAt: string;
  @Expose() updatedAt: string;
}

export const dto2entity = async (
  dto: PostDivisionDto | PutDivisionDto,
): Promise<DivisionEntity> => {
  const entity = new DivisionEntity();
  entity.number = dto.number;
  entity.name = dto.name;

  return entity;
};
