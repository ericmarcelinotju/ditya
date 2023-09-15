import { BaseDto } from 'src/utils/dto';
import { IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose } from 'class-transformer';
import { PagingRequest } from 'src/utils/dto';
import { PermissionDto } from './permission.dto';

export class PostRoleDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Role code' })
  code: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Role name' })
  name: string;

  @IsOptional()
  @ApiProperty({ description: 'Role description' })
  description: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Role permissions' })
  permissionIds: string[];
}

export class PutRoleDto extends BaseDto {
  @IsOptional()
  @ApiProperty({ description: 'Role code' })
  code?: string;

  @IsOptional()
  @ApiProperty({ description: 'Role name' })
  name?: string;

  @IsOptional()
  @ApiProperty({ description: 'Role description' })
  description?: string;

  @IsOptional()
  @ApiProperty({ description: 'Role permissions' })
  permissionIds: string[];
}

export class GetRoleDto extends PagingRequest {}

@Exclude()
export class RoleDto extends BaseDto {
  @Expose() id: string;
  @Expose() code: string;
  @Expose() name: string;
  @Expose() description: string;
  @Expose() permissions: PermissionDto[];
  @Expose() created_at: Date;
  @Expose() updated_at: Date;
}
