import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  UseGuards,
  UsePipes,
  ValidationPipe,
  Body,
  Param,
  Query,
  Req,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ProjectService } from './project.service';
import { SessionGuard } from '../../auth/session.guard';
import { BaseResponse } from 'src/utils/response';
import { text } from 'src/constant/text';
import { PagingResponse } from 'src/utils/dto';
import {
  CloseProjectDto,
  GetProjectDto,
  PostProjectDto,
  ProjectDto,
  PutProjectDto,
} from 'src/dto/project.dto';
import { getUser } from 'src/utils/request';
import { Request } from 'express';

@ApiTags('project')
@Controller('api/project')
export class ProjectController {
  constructor(private readonly projectService: ProjectService) {}

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Creates new project' })
  @ApiBody({
    type: PostProjectDto,
    examples: {
      a: {
        summary: 'Success create new project',
        value: {
          code: 'DVS003',
          name: 'Division 3',
          status: 'initiate',
          source: 'Cold Call',
          user_id: 'uuid',
          client_id: 'uuid',
        } as PostProjectDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<ProjectDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Post()
  async post(@Body() body: PostProjectDto): Promise<BaseResponse<ProjectDto>> {
    const result = await this.projectService.create(body);

    return new BaseResponse<ProjectDto>(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update project data' })
  @ApiBody({
    type: PutProjectDto,
    examples: {
      a: {
        summary: 'Success update project',
        value: {
          code: 'DVS003',
          name: 'Division 3',
          status: 'initiate',
          source: 'Cold Call',
          user_id: 'uuid',
          client_id: 'uuid',
        } as PutProjectDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<ProjectDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Put('/:id')
  async put(
    @Param('id') id: string,
    @Body() body: PutProjectDto,
    @Req() req: Request,
  ): Promise<BaseResponse<ProjectDto>> {
    const user = getUser(req);
    const result = await this.projectService.update(id, body, user);

    return new BaseResponse<ProjectDto>(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get list of projects' })
  @ApiResponse({
    type: BaseResponse<PagingResponse<ProjectDto>>,
    status: 200,
  })
  @UsePipes(ValidationPipe)
  @Get()
  async get(
    @Query() body: GetProjectDto,
  ): Promise<BaseResponse<PagingResponse<ProjectDto>>> {
    const result = await this.projectService.read(body);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get divisions by id' })
  @ApiResponse({ type: BaseResponse<null>, status: 200 })
  @UsePipes(ValidationPipe)
  @Delete('/:id')
  async delete(@Param('id') id: string): Promise<BaseResponse<null>> {
    await this.projectService.remove(id);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, null);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get project detail by id' })
  @ApiResponse({ type: BaseResponse<ProjectDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Get('/:id')
  async detail(@Param('id') id: string): Promise<BaseResponse<ProjectDto>> {
    const result = await this.projectService.findOneById(id);
    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get project detail by id' })
  @ApiResponse({ type: BaseResponse<ProjectDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Put('/close/:id')
  async closeProject(
    @Param('id') id: string,
    @Body() body: CloseProjectDto,
  ): Promise<BaseResponse<ProjectDto>> {
    const result = await this.projectService.closeProject(id, body);
    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }
}
