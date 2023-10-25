import { CACHE_MANAGER, Inject, Injectable } from '@nestjs/common';
import { compare as compareHash } from 'bcrypt';
import { Cache } from 'cache-manager';
import { PostUserDto, UserDto } from 'src/dto/user.dto';
import { RoleService } from 'src/module/role/role.service';
import { UserService } from 'src/module/user/user.service';
import { RegisterDto } from './auth.dto';
import { randomUUID } from 'crypto';
import { config } from 'src/config';

type AuthToken = string;

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private roleService: RoleService,
    @Inject(CACHE_MANAGER)
    private cacheManager: Cache,
  ) {}

  async login(
    user: Omit<UserDto, 'password'>,
    isRememberMe = false,
  ): Promise<AuthToken> {
    const accessToken = randomUUID();
    await this.cacheManager.set(`${config.authName}-${accessToken}`, user, {
      ttl: isRememberMe ? 31540000 : undefined,
    });
    return accessToken;
  }

  async logout(accessToken: string): Promise<void> {
    await this.cacheManager.del(`${config.authName}-${accessToken}`);
  }

  async accessUser(accessToken: string): Promise<UserDto> {
    console.log(`${config.authName}-${accessToken}`);
    return await this.cacheManager.get<UserDto>(
      `${config.authName}-${accessToken}`,
    );
  }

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
