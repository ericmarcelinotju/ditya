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
  GetProjectMeetingDto,
  PostProjectMeetingDto,
  ProjectMeetingDto,
  PutProjectMeetingDto,
} from 'src/dto/project-meeting.dto';
import { PagingResponse } from 'src/utils/dto';
import { BaseResponse } from 'src/utils/response';
import { ProjectMeetingService } from './meeting.service';

@ApiTags('project-meeting')
@Controller('api/project-meeting')
export class ProjectMeetingController {
  constructor(private readonly projectMeetingService: ProjectMeetingService) {}

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Creates new product category' })
  @ApiBody({
    type: PostProjectMeetingDto,
    examples: {
      a: {
        summary: 'Success update product meeting',
        value: {
          date: 0,
          subject: '',
          attendee: '',
          summary: '',
          picture: '',
          attachment: '',
          projectUpdateId: '',
        } as PutProjectMeetingDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<ProjectMeetingDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Post()
  async post(
    @Body() body: PostProjectMeetingDto,
  ): Promise<BaseResponse<ProjectMeetingDto>> {
    const result = await this.projectMeetingService.create(body);

    return new BaseResponse<ProjectMeetingDto>(
      200,
      text.RESPONSE_SUCCESS,
      result,
    );
  }
  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update product cost data' })
  @ApiBody({
    type: PutProjectMeetingDto,
    examples: {
      a: {
        summary: 'Success update product meeting',
        value: {
          date: 0,
          subject: '',
          attendee: '',
          summary: '',
          picture: '',
          attachment: '',
          projectUpdateId: '',
        } as PutProjectMeetingDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<ProjectMeetingDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Put('/:id')
  async put(
    @Param('id') id: string,
    @Body() body: PutProjectMeetingDto,
  ): Promise<BaseResponse<ProjectMeetingDto>> {
    const result = await this.projectMeetingService.update(id, body);

    return new BaseResponse<ProjectMeetingDto>(
      200,
      text.RESPONSE_SUCCESS,
      result,
    );
  }

  @ApiOperation({ summary: 'Get list of product cost' })
  @ApiResponse({
    type: BaseResponse<PagingResponse<ProjectMeetingDto>>,
    status: 200,
  })
  @UsePipes(ValidationPipe)
  @Get()
  async get(
    @Query() body: GetProjectMeetingDto,
  ): Promise<BaseResponse<PagingResponse<ProjectMeetingDto>>> {
    const result = await this.projectMeetingService.read(body);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete product cost by id' })
  @ApiResponse({ type: BaseResponse<null>, status: 200 })
  @UsePipes(ValidationPipe)
  @Delete('/:id')
  async delete(@Param('id') id: string): Promise<BaseResponse<null>> {
    await this.projectMeetingService.remove(id);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, null);
  }
}
