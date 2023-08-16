import { Injectable } from '@nestjs/common';
import { PassportSerializer } from '@nestjs/passport';
import { UserDto } from 'src/dto/user.dto';

import { UserEntity } from 'src/model/user.entity';
import { UserService } from 'src/module/user/user.service';

@Injectable()
export class AuthSerializer extends PassportSerializer {
  constructor(private readonly userService: UserService) {
    super();
  }
  serializeUser(
    user: UserEntity,
    done: (err: Error, user: { id: string; roleCode: string }) => void,
  ) {
    done(null, { id: user.id, roleCode: user.role.code });
  }

  async deserializeUser(
    payload: { id: string; roleCode: string },
    done: (err: Error, user: Omit<UserDto, 'password'>) => void,
  ) {
    const user = await this.userService.findOneById(payload.id);
    done(null, user);
  }
}
