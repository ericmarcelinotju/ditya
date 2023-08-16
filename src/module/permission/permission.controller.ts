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
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { PermissionService } from './permission.service';
import {
  PermissionDto,
  PostPermissionDto,
  GetPermissionDto,
  PutPermissionDto,
} from 'src/dto/permission.dto';
import { SessionGuard } from '../../auth/session.guard';
import { BaseResponse } from 'src/utils/response';
import { text } from 'src/constant/text';
import { PagingResponse } from 'src/utils/dto';

@ApiTags('permission')
@Controller('api/permission')
export class PermissionController {
  constructor(private readonly permissionService: PermissionService) {}

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Creates new permission' })
  @ApiBody({
    type: PostPermissionDto,
    examples: {
      a: {
        summary: 'Success create new permission',
        value: {
          module: 'User',
          method: 'POST',
        } as PostPermissionDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<PermissionDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Post()
  async post(
    @Body() body: PostPermissionDto,
  ): Promise<BaseResponse<PermissionDto>> {
    const result = await this.permissionService.create(body);

    return new BaseResponse<PermissionDto>(
      200,
      text.RESPONSE_SUCCESS,
      null,
      result,
    );
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update permission data' })
  @ApiBody({
    type: PutPermissionDto,
    examples: {
      a: {
        summary: 'Success create new permission',
        value: {
          email: 'bruce_banner@yopmail.com',
          name: 'bruce_banner',
          password: 'Password123$',
        } as PutPermissionDto,
      },
      b: {
        summary: 'Failed with invalid password',
        value: {
          email: 'bruce_banner@yopmail.com',
          name: 'bruce_banner',
          password: 'q12345',
        } as PutPermissionDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<PermissionDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Put('/:id')
  async put(
    @Param('id') id: string,
    @Body() body: PutPermissionDto,
  ): Promise<BaseResponse<PermissionDto>> {
    const result = await this.permissionService.update(id, body);

    return new BaseResponse<PermissionDto>(
      200,
      text.RESPONSE_SUCCESS,
      null,
      result,
    );
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get list of permissions' })
  @ApiResponse({
    type: BaseResponse<PagingResponse<PermissionDto>>,
    status: 200,
  })
  @UsePipes(ValidationPipe)
  @Get()
  async get(
    @Query() body: GetPermissionDto,
  ): Promise<BaseResponse<PagingResponse<PermissionDto>>> {
    const result = await this.permissionService.read(body);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, null, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get list of permissions' })
  @ApiResponse({ type: BaseResponse<null>, status: 200 })
  @UsePipes(ValidationPipe)
  @Delete('/:id')
  async delete(@Param('id') id: string): Promise<BaseResponse<null>> {
    await this.permissionService.remove(id);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, null, null);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get permission detail by id' })
  @ApiResponse({ type: BaseResponse<PermissionDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Get('/:id')
  async detail(@Param('id') id: string): Promise<BaseResponse<PermissionDto>> {
    const result = await this.permissionService.findOneById(id);
    return new BaseResponse(200, text.RESPONSE_SUCCESS, null, result);
  }
}
