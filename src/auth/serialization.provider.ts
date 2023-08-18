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
  serializeUser(user: UserEntity, done: (err: Error, user: UserDto) => void) {
    done(null, new UserDto(user));
  }

  async deserializeUser(
    payload: UserDto,
    done: (err: Error, user: Omit<UserDto, 'password'>) => void,
  ) {
    done(null, payload);
  }
}
