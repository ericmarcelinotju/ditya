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
import { UserEntity } from 'src/model/user.entity';
import { RoleEntity } from 'src/model/role.entity';
import * as dateUtils from 'src/utils/date';
import { IsSameAs } from 'src/decorator/match.decorator';
import { config } from 'src/config';
import { DivisionDto } from './division.dto';
import { DivisionEntity } from 'src/model/division.entity';

export class PostUserDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Your user name' })
  username: string;

  @IsNotEmpty()
  @IsEmail()
  @ApiProperty({ description: 'Your email' })
  email: string;

  @IsOptional()
  @IsPhoneNumber('ID')
  @ApiProperty({ description: 'Your user phone number' })
  phone?: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Your password' })
  password: string;

  @IsSameAs('password')
  @IsNotEmpty()
  @ApiProperty({ description: 'Confirm password' })
  confirmPassword: string;

  @IsOptional()
  @ApiProperty({ type: 'string', format: 'binary', description: 'User avatar' })
  avatar?: string;

  @IsOptional()
  @ApiProperty({ description: 'User first name' })
  firstName?: string;

  @IsOptional()
  @ApiProperty({ description: 'User last name' })
  lastName?: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'User role' })
  roleId: string;

  @IsOptional()
  @ApiProperty({ description: 'User division' })
  divisionId?: string;
}

export class PutUserDto extends BaseDto {
  @IsOptional()
  @ApiProperty({ description: 'Your user name' })
  username?: string;

  @IsOptional()
  @IsEmail()
  @ApiProperty({ description: 'Your email' })
  email?: string;

  @IsOptional()
  @IsPhoneNumber('ID')
  @ApiProperty({ description: 'Your user phone number' })
  phone?: string;

  @IsOptional()
  @ApiProperty({ description: 'User first name' })
  firstName?: string;

  @IsOptional()
  @ApiProperty({ description: 'User last name' })
  lastName?: string;

  @IsOptional()
  @ApiProperty({ description: 'Your password' })
  password?: string;

  @IsSameAs('password')
  @IsOptional()
  @ApiProperty({ description: 'Confirm password' })
  confirmPassword?: string;

  @IsOptional()
  @ApiProperty({ type: 'string', format: 'binary', description: 'User avatar' })
  avatar?: string;

  @IsOptional()
  @ApiProperty({ description: 'User role' })
  roleId?: string;

  @IsOptional()
  @ApiProperty({ description: 'User division' })
  divisionId?: string;
}

export class ConfirmUserDTO extends BaseDto {
  @IsOptional()
  @ApiProperty({ description: 'Company code' })
  error: string[];

  @IsNotEmpty()
  @ApiProperty({ description: 'Your user name' })
  username: string;

  @IsNotEmpty()
  @IsEmail()
  @ApiProperty({ description: 'Your email' })
  email: string;

  @IsOptional()
  @IsPhoneNumber('ID')
  @ApiProperty({ description: 'Your user phone number' })
  phone?: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Your password' })
  password: string;

  @IsOptional()
  @ApiProperty({ description: 'User first name' })
  firstName?: string;

  @IsOptional()
  @ApiProperty({ description: 'User last name' })
  lastName?: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'User role' })
  roleId: string;

  @IsOptional()
  @ApiProperty({ description: 'User division' })
  divisionId?: string;
}

export class GetUserDto extends PagingRequest {
  @IsOptional()
  @ApiProperty({ description: 'User division' })
  divisionId?: string;
}

@Exclude()
export class UserDto extends BaseDto {
  constructor(entity: UserEntity) {
    super();

    this.id = entity.id;
    this.username = entity.username;
    this.phone = entity.phone;
    this.email = entity.email;
    if (entity.avatar && entity.avatar.length > 0) {
      this.avatar = `${config.baseUrl}/${entity.avatar}`;
      this.avatarPath = entity.avatar;
    }
    if (entity.role) {
      this.roleId = entity.role.id;
      this.role = entity.role;
    }
    if (entity.division) {
      this.divisionId = entity.division.id;
      this.division = new DivisionDto(entity.division);
    }
    this.password = entity.password;
    this.firstName = entity.firstName;
    this.lastName = entity.lastName;
    this.createdAt = dateUtils.toString(entity.createdAt);
    this.updatedAt = dateUtils.toString(entity.updatedAt);
  }

  @Expose() id: string;
  @Expose() username: string;
  @Expose() phone: string;
  @Expose() email: string;
  @Expose() avatar: string;
  @Expose() avatarPath: string;
  @Exclude() password: string;
  @Expose() firstName: string;
  @Expose() lastName: string;
  @Expose() roleId: string;
  @Expose() role: RoleDto;
  @Expose() divisionId: string;
  @Expose() division: DivisionDto;
  @Expose() createdAt: string;
  @Expose() updatedAt: string;
}

export const dto2entity = async (
  dto: PostUserDto | PutUserDto,
): Promise<UserEntity> => {
  const entity = new UserEntity();
  entity.username = dto.username;
  entity.phone = dto.phone;
  entity.email = dto.email;
  entity.firstName = dto.firstName;
  entity.lastName = dto.lastName;
  entity.avatar = dto.avatar;

  if (dto.password) {
    const hashedPassword = await bcrypt(dto.password, 10);
    entity.password = hashedPassword;
  }
  console.log(dto);
  if (dto.roleId) {
    entity.role = new RoleEntity();
    entity.role.id = dto.roleId;
  }

  if (dto.divisionId) {
    entity.division = new DivisionEntity();
    entity.division.id = dto.divisionId;
  }

  return entity;
};
