import { Request } from 'express';
import { UnprocessableEntityException } from '@nestjs/common';
import { UserDto } from 'src/dto/user.dto';

export const getLocalUser = (req: Request): UserDto => {
  if (req['user']) {
    const user: UserDto = <UserDto>req['user'];
    if (user) {
      return user;
    }
  }
  throw new UnprocessableEntityException('no user detected');
};

export const getUser = (req: Request): UserDto => {
  if (req['user']) {
    const user: UserDto = <UserDto>req['user'];
    if (user) {
      return user;
    }
  }
  throw new UnprocessableEntityException('no user detected');
};
