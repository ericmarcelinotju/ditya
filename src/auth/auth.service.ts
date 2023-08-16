import { Injectable } from '@nestjs/common';
import { ForbiddenException } from '@nestjs/common/exceptions';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import { compare as compareHash } from 'bcrypt';
import { PostUserDto, PutUserDto, UserDto } from 'src/dto/user.dto';
import { RoleService } from 'src/module/role/role.service';
import { UserService } from 'src/module/user/user.service';
import { AuthTokenDto, RegisterDto } from './auth.dto';
import { AuthDto } from 'src/dto/auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private roleService: RoleService,
  ) {}

  async validateUser(username: string, pass: string): Promise<UserDto> {
    const user = await this.userService.findOneByUsername(username);
    const isPassCorrect = await compareHash(pass, user.password);
    if (user && isPassCorrect) {
      user.password = '';
      return user;
    }
    return null;
  }

  async register(dto: RegisterDto): Promise<UserDto> {
    const memberRole = await this.roleService.findOneByCode('member');
    const createUser: PostUserDto = {
      ...dto,
      roleId: memberRole.id,
    };
    return await this.userService.create(createUser);
  }
}
