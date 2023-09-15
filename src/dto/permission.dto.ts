import { BaseDto } from 'src/utils/dto';
import { IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose } from 'class-transformer';
import { PagingRequest } from 'src/utils/dto';
import { PermissionMethod } from 'src/constant/enum';

export class PostPermissionDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Permission for module' })
  module: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Permission for method' })
  method: PermissionMethod;
}

export class PutPermissionDto extends BaseDto {
  @IsOptional()
  @ApiProperty({ description: 'Permission for module' })
  module?: string;

  @IsOptional()
  @ApiProperty({ description: 'Permission for method' })
  method?: PermissionMethod;
}

export class GetPermissionDto extends PagingRequest {}

@Exclude()
export class PermissionDto extends BaseDto {
  @Expose() id: string;
  @Expose() module: string;
  @Expose() method: PermissionMethod;
  @Expose() created_at: Date;
  @Expose() updated_at: Date;
}
