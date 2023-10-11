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

  cookieLookup(request: Request): string {
    const cookies = request.headers.cookie?.split(';');
    if (!cookies || cookies.length <= 0) {
      return null;
    }
    const cookie = cookies.find(
      (cookie) => cookie.search(config.authName) !== -1,
    );
    if (!cookie || cookies.length <= 0) {
      return null;
    }
    return cookie.trim().replace(`${config.authName}=`, '');
  }

  headerLookup(request: Request): string {
    let authHeader = request.headers['Authorization'];
    if (typeof authHeader === 'object') {
      authHeader = authHeader[0];
    }
    if (!authHeader || authHeader.length <= 0) {
      return null;
    }
    const authToken = authHeader.replace(`Bearer `, '');
    return authToken;
  }

  async validate(request: Request): Promise<any> {
    // Cookie lookup
    let accessToken = this.cookieLookup(request);
    if (!accessToken || accessToken.length <= 0) {
      accessToken = this.headerLookup(request);
    }
    if (!accessToken || accessToken.length <= 0) {
      throw new UnauthorizedException('token not found');
    }

    const user = await this.authService.accessUser(accessToken);
    if (!user) {
      throw new UnauthorizedException('access token invalid');
    }
    (request as any).accessToken = accessToken;
    return user;
  }
}
