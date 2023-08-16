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
import { RoleService } from './role.service';
import { RoleDto, PostRoleDto, GetRoleDto, PutRoleDto } from 'src/dto/role.dto';
import { SessionGuard } from '../../auth/session.guard';
import { BaseResponse } from 'src/utils/response';
import { text } from 'src/constant/text';
import { PagingResponse } from 'src/utils/dto';

@ApiTags('role')
@Controller('api/role')
export class RoleController {
  constructor(private readonly roleService: RoleService) {}

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Creates new role' })
  @ApiBody({
    type: PostRoleDto,
    examples: {
      a: {
        summary: 'Success create new role',
        value: {
          code: 'super_admin',
          name: 'Super Administrator',
          description: 'Able to access everything',
          permissionIds: [],
        } as PostRoleDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<RoleDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Post()
  async post(@Body() body: PostRoleDto): Promise<BaseResponse<RoleDto>> {
    const result = await this.roleService.create(body);

    return new BaseResponse<RoleDto>(200, text.RESPONSE_SUCCESS, null, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update role data' })
  @ApiBody({
    type: PutRoleDto,
    examples: {
      a: {
        summary: 'Success create new role',
        value: {
          code: 'super_admin',
          name: 'Super Administrator',
          description: 'Able to access everything',
          permissionIds: [],
        } as PutRoleDto,
      },
      b: {
        summary: 'Failed with invalid password',
        value: {
          code: 'admin',
          name: 'Administrator',
          description: 'Access most of application features',
          permissionIds: [],
        } as PutRoleDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<RoleDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Put('/:id')
  async put(
    @Param('id') id: string,
    @Body() body: PutRoleDto,
  ): Promise<BaseResponse<RoleDto>> {
    const result = await this.roleService.update(id, body);

    return new BaseResponse<RoleDto>(200, text.RESPONSE_SUCCESS, null, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get list of roles' })
  @ApiResponse({ type: BaseResponse<PagingResponse<RoleDto>>, status: 200 })
  @UsePipes(ValidationPipe)
  @Get()
  async get(
    @Query() body: GetRoleDto,
  ): Promise<BaseResponse<PagingResponse<RoleDto>>> {
    const result = await this.roleService.read(body);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, null, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get list of roles' })
  @ApiResponse({ type: BaseResponse<null>, status: 200 })
  @UsePipes(ValidationPipe)
  @Delete('/:id')
  async delete(@Param('id') id: string): Promise<BaseResponse<null>> {
    await this.roleService.remove(id);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, null, null);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get role detail by id' })
  @ApiResponse({ type: BaseResponse<RoleDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Get('/:id')
  async detail(@Param('id') id: string): Promise<BaseResponse<RoleDto>> {
    const result = await this.roleService.findOneById(id);
    return new BaseResponse(200, text.RESPONSE_SUCCESS, null, result);
  }
}
