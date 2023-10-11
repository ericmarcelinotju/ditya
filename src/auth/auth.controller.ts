import { Request, Response } from 'express';
import { Body, Controller, Post, Req, Res, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBody, ApiResponse } from '@nestjs/swagger';
import { text } from 'src/constant/text';
import { UserDto } from 'src/dto/user.dto';
import { getLocalUser, getUser } from 'src/utils/request';
import { BaseResponse } from 'src/utils/response';
import { LoginDto, LoginResponseDto, RegisterDto } from './auth.dto';
import { AuthService } from './auth.service';
import { SessionGuard } from './session.guard';
import { LocalGuard } from './local.guard';
import { config } from 'src/config';

@ApiTags('auth')
@Controller('api/auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @UseGuards(LocalGuard)
  @ApiOperation({ summary: 'Login with username and password' })
  @ApiBody({
    type: LoginDto,
    examples: {
      a: {
        summary: 'Login with existing user',
        value: {
          username: 'super',
          password: 'Super123@',
        } as LoginDto,
      },
      b: {
        summary: 'Login with incorrect credential',
        value: {
          username: 'bruce_banner',
          password: 'Password123@',
        } as LoginDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<LoginResponseDto>, status: 200 })
  @Post('login')
  async login(
    @Req() req: Request,
    @Res({ passthrough: true }) resp: Response,
    @Body() body: LoginDto,
  ): Promise<BaseResponse<LoginResponseDto>> {
    const user = getLocalUser(req);
    const accessToken = await this.authService.login(user, body.remember_me);

    const response: LoginResponseDto = {
      accessToken: accessToken,
      user,
    };

    resp.cookie(config.authName, accessToken, {
      httpOnly: true,
    });

    return new BaseResponse(200, text.RESPONSE_SUCCESS, response);
  }

  @UseGuards(SessionGuard)
  @ApiOperation({ summary: 'Log out an existing user' })
  @ApiResponse({ type: BaseResponse<void>, status: 200 })
  @Post('logout')
  async logout(@Req() req: Request): Promise<BaseResponse<void>> {
    const accessToken = (req as any).accessToken;
    await this.authService.logout(accessToken);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, null);
  }

  @ApiOperation({ summary: 'Register new user' })
  @ApiBody({
    type: RegisterDto,
    examples: {
      a: {
        summary: 'Success create new user',
        value: {
          email: 'bruce_banner@yopmail.com',
          username: 'bruce_banner',
          phone: '08123456789',
          password: 'Password123$',
        } as RegisterDto,
      },
      b: {
        summary: 'Failed with invalid password',
        value: {
          email: 'bruce_banner@yopmail.com',
          username: 'bruce_banner',
          phone: '08123456789',
          password: 'q12345',
        } as RegisterDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<UserDto>, status: 200 })
  @Post('register')
  async register(@Body() body: RegisterDto): Promise<BaseResponse<UserDto>> {
    const result = await this.authService.register(body);
    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }
}
