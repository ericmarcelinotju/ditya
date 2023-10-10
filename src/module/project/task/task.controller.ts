import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { SessionGuard } from 'src/auth/session.guard';
import { text } from 'src/constant/text';
import {
  GetProjectTaskDto,
  PostProjectTaskDto,
  ProjectTaskDto,
  PutProjectTaskDto,
} from 'src/dto/project-task.dto';
import { PagingResponse } from 'src/utils/dto';
import { BaseResponse } from 'src/utils/response';
import { ProjectTaskService } from './task.service';

@ApiTags('project-task')
@Controller('api/project-task')
export class ProjectTaskController {
  constructor(private readonly projectTaskService: ProjectTaskService) {}

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Creates new product category' })
  @ApiBody({
    type: PostProjectTaskDto,
    examples: {
      a: {
        summary: 'Success update product task',
        value: {
          date: 0,
          name: '',
          description: '',
          attendees: [''],
          picture: '',
          attachment: '',
          projectId: '',
        } as PutProjectTaskDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<ProjectTaskDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Post()
  async post(
    @Body() body: PostProjectTaskDto,
  ): Promise<BaseResponse<ProjectTaskDto>> {
    const result = await this.projectTaskService.create(body);

    return new BaseResponse<ProjectTaskDto>(200, text.RESPONSE_SUCCESS, result);
  }
  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update product cost data' })
  @ApiBody({
    type: PutProjectTaskDto,
    examples: {
      a: {
        summary: 'Success update product task',
        value: {
          date: 0,
          name: '',
          description: '',
          attendees: [''],
          picture: '',
          attachment: '',
          projectId: '',
        } as PutProjectTaskDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<ProjectTaskDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Put('/:id')
  async put(
    @Param('id') id: string,
    @Body() body: PutProjectTaskDto,
  ): Promise<BaseResponse<ProjectTaskDto>> {
    const result = await this.projectTaskService.update(id, body);

    return new BaseResponse<ProjectTaskDto>(200, text.RESPONSE_SUCCESS, result);
  }

  @ApiOperation({ summary: 'Get list of product cost' })
  @ApiResponse({
    type: BaseResponse<PagingResponse<ProjectTaskDto>>,
    status: 200,
  })
  @UsePipes(ValidationPipe)
  @Get()
  async get(
    @Query() body: GetProjectTaskDto,
  ): Promise<BaseResponse<PagingResponse<ProjectTaskDto>>> {
    const result = await this.projectTaskService.read(body);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete product cost by id' })
  @ApiResponse({ type: BaseResponse<null>, status: 200 })
  @UsePipes(ValidationPipe)
  @Delete('/:id')
  async delete(@Param('id') id: string): Promise<BaseResponse<null>> {
    await this.projectTaskService.remove(id);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, null);
  }
}
