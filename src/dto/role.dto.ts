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

  @IsOptional()
  @ApiProperty({ description: 'Role is manager' })
  isManager: boolean;

  @IsNotEmpty()
  @ApiProperty({ description: 'Role permissions' })
  permissions: PermissionDto[];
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
  @ApiProperty({ description: 'Role is manager' })
  isManager?: boolean;

  @IsOptional()
  @ApiProperty({ description: 'Role permissions' })
  permissions: PermissionDto[];
}

export class GetRoleDto extends PagingRequest {}

@Exclude()
export class RoleDto extends BaseDto {
  @Expose() id: string;
  @Expose() code: string;
  @Expose() name: string;
  @Expose() description?: string;
  @Expose() isManager: boolean;
  @Expose() permissions: PermissionDto[];
  @Expose() createdAt: Date;
  @Expose() updatedAt: Date;
}
