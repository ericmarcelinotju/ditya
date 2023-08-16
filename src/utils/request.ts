import { Request } from 'express';
import { UnprocessableEntityException } from '@nestjs/common';
import { AuthDto } from 'src/dto/auth.dto';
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

export const getUser = (req: Request): AuthDto => {
  if (req['user']) {
    const auth: AuthDto = <AuthDto>req['user'];
    if (auth) {
      return auth;
    }
  }
  throw new UnprocessableEntityException('no user detected');
};
