import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose, Type } from 'class-transformer';
import { IsEmail, IsNotEmpty } from 'class-validator';
import { BaseDto } from 'src/utils/dto';
import { UserDto } from 'src/dto/user.dto';
import { IsSameAs } from 'src/decorator/match.decorator';

export class AuthTokenDto {
  accessToken: string;
  refreshToken: string;
}

export class LoginDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Login username' })
  username: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Login password' })
  password: string;
}

export class LoginResponseDto extends BaseDto {
  @Expose()
  @ApiProperty({ description: 'JWT Access Token' })
  accessToken: string;

  @Exclude()
  @ApiProperty({ description: 'JWT Refresh Token' })
  refreshToken: string;

  @Type(() => UserDto)
  @ApiProperty({ description: 'Logged in user information' })
  user: UserDto;
}

export class RegisterDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Your user id' })
  id: string;

  @ApiProperty({ description: 'Your user name' })
  username: string;

  @ApiProperty({ description: 'Your user phone number' })
  phone: string;

  @IsEmail()
  @ApiProperty({ description: 'Your email' })
  email: string;

  @ApiProperty({ description: 'Your password' })
  password: string;

  @IsSameAs('password')
  @ApiProperty({ description: 'Your password' })
  confirmPassword: string;
}

export class RefreshDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Refresh token' })
  refreshToken: string;
}
