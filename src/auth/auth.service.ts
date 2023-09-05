import { Injectable } from '@nestjs/common';
import { compare as compareHash } from 'bcrypt';
import { PostUserDto, UserDto } from 'src/dto/user.dto';
import { RoleService } from 'src/module/role/role.service';
import { UserService } from 'src/module/user/user.service';
import { RegisterDto } from './auth.dto';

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
