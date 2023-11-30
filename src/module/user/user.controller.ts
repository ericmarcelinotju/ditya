import { unlinkSync } from 'fs';
import {
  Controller,
  Get,
  Post,
  Body,
  UsePipes,
  ValidationPipe,
  UseGuards,
  Param,
  Put,
  Query,
  Delete,
  UploadedFile,
  UseInterceptors,
  Req,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { text } from 'src/constant/text';
import { SessionGuard } from 'src/auth/session.guard';
import { PagingResponse } from 'src/utils/dto';
import { BaseResponse } from 'src/utils/response';
import {
  UserDto,
  PostUserDto,
  GetUserDto,
  PutUserDto,
  ConfirmUserDTO,
} from 'src/dto/user.dto';
import { UserService } from './user.service';
import { Request } from 'express';
import { defaultStorage } from 'src/config/uploadStorage';

@ApiTags('user')
@Controller('api/user')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Creates new user' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    type: PostUserDto,
    examples: {
      a: {
        summary: 'Success create new user',
        value: {
          email: 'bruce_banner@yopmail.com',
          username: 'bruce_banner',
          phone: '08123456789',
          password: 'Password123$',
        } as PostUserDto,
      },
      b: {
        summary: 'Failed with invalid password',
        value: {
          email: 'bruce_banner@yopmail.com',
          username: 'bruce_banner',
          phone: '08123456789',
          password: 'q12345',
        } as PostUserDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<UserDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @UseInterceptors(
    FileInterceptor('avatar', { storage: defaultStorage('user/avatar') }),
  )
  @Post()
  async post(
    @Body() body: PostUserDto,
    @Req() req: Request,
    @UploadedFile()
    avatar?: Express.Multer.File,
  ): Promise<BaseResponse<UserDto>> {
    try {
      if (avatar) {
        body.avatar = avatar.path;
      }
      const result = await this.userService.create(body);

      return new BaseResponse<UserDto>(200, text.RESPONSE_SUCCESS, result);
    } catch (err) {
      if (avatar) {
        unlinkSync(avatar.path);
      }
      throw err;
    }
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update user data' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    type: PutUserDto,
    examples: {
      a: {
        summary: 'Success create new user',
        value: {
          email: 'bruce_banner@yopmail.com',
          name: 'bruce_banner',
          password: 'Password123$',
        } as unknown as PutUserDto,
      },
      b: {
        summary: 'Failed with invalid password',
        value: {
          email: 'bruce_banner@yopmail.com',
          name: 'bruce_banner',
          password: 'q12345',
        } as unknown as PutUserDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<UserDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @UseInterceptors(
    FileInterceptor('avatar', { storage: defaultStorage('user/avatar') }),
  )
  @Put('/:id')
  async put(
    @Param('id') id: string,
    @Body() body: PutUserDto,
    @Req() req: Request,
    @UploadedFile() avatar?: Express.Multer.File,
  ): Promise<BaseResponse<UserDto>> {
    let oldUser: UserDto;
    let result: UserDto;
    if (body.avatar) {
      body.avatar = body.avatar.replace(
        `${req.protocol}://${req.get('Host')}/`,
        '',
      );
    }
    try {
      oldUser = await this.userService.findOneById(id);

      if (avatar) {
        body.avatar = avatar.path;
      }
      result = await this.userService.update(id, body);
    } catch (err) {
      if (avatar) {
        unlinkSync(avatar.path);
      }
      throw err;
    }
    try {
      if (avatar && oldUser.avatar && oldUser.avatar.length > 0) {
        unlinkSync(oldUser.avatarPath);
      }
    } catch {}

    return new BaseResponse<UserDto>(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get list of users' })
  @ApiResponse({ type: BaseResponse<PagingResponse<UserDto>>, status: 200 })
  @UsePipes(ValidationPipe)
  @Get()
  async get(
    @Query() body: GetUserDto,
  ): Promise<BaseResponse<PagingResponse<UserDto>>> {
    const result = await this.userService.read(body);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get list of users' })
  @ApiResponse({ type: BaseResponse<null>, status: 200 })
  @UsePipes(ValidationPipe)
  @Delete('/:id')
  async delete(@Param('id') id: string): Promise<BaseResponse<null>> {
    await this.userService.remove(id);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, null);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user detail by id' })
  @ApiResponse({ type: BaseResponse<UserDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Get('/:id')
  async detail(@Param('id') id: string): Promise<BaseResponse<UserDto>> {
    const result = await this.userService.findOneById(id);
    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Creates new user' })
  @ApiConsumes('multipart/form-data')
  @ApiResponse({ type: BaseResponse<PostUserDto[]>, status: 200 })
  @UsePipes(ValidationPipe)
  @UseInterceptors(FileInterceptor('file', { storage: defaultStorage('user') }))
  @Post('/import')
  async importUser(
    @UploadedFile()
    file?: Express.Multer.File,
  ): Promise<BaseResponse<PostUserDto[]>> {
    const result = await this.userService.import(file.path);

    return new BaseResponse<PostUserDto[]>(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Confirm Import new user' })
  @ApiConsumes('multipart/form-data')
  @ApiResponse({ type: BaseResponse<UserDto[]>, status: 200 })
  @UsePipes(ValidationPipe)
  @Post('/confirm')
  async confirmImport(
    @Body() dtos: ConfirmUserDTO[],
  ): Promise<BaseResponse<UserDto[]>> {
    const result = await this.userService.confirmImport(dtos);

    return new BaseResponse<UserDto[]>(200, text.RESPONSE_SUCCESS, result);
  }
}
