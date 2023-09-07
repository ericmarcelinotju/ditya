import { Strategy } from 'passport-custom';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { AuthService } from './auth.service';
import { Request } from 'express';
import { config } from 'src/config';

@Injectable()
export class SessionStrategy extends PassportStrategy(Strategy, 'session') {
  constructor(private authService: AuthService) {
    super();
  }

  async validate(request: Request): Promise<any> {
    let accessToken: string;
    // Cookie lookup
    const cookies = request.headers.cookie.split(';');
    const cookie = cookies.find(
      (cookie) => cookie.search(config.authName) === 0,
    );
    accessToken = cookie.replace(`${config.authName}=`, '');

    // TODO : Header lookup

    const user = await this.authService.accessUser(accessToken);
    if (!user) {
      throw new UnauthorizedException('access token invalid');
    }
    return user;
  }
}
