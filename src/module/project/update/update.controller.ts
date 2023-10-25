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
import { text } from 'src/constant/text';
import { SessionGuard } from 'src/auth/session.guard';
import { PagingResponse } from 'src/utils/dto';
import { BaseResponse } from 'src/utils/response';
import {
  ProjectUpdateDto,
  PostProjectUpdateDto,
  GetProjectUpdateDto,
  PutProjectUpdateDto,
} from 'src/dto/project-update.dto';
import { ProjectUpdateService } from './update.service';
import { ProjectStatus } from 'src/constant/enum';
import { ProjectService } from '../project.service';

@ApiTags('project-update')
@Controller('api/project-update')
export class ProjectUpdateController {
  constructor(
    private readonly productUpdateService: ProjectUpdateService,
    private readonly productService: ProjectService,
  ) {}

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Creates new product category' })
  @ApiBody({
    type: PostProjectUpdateDto,
    examples: {
      a: {
        summary: 'Success update product Update',
        value: {
          projectId: 'uuid',
          status: ProjectStatus.LEAD,
          date: 0,
          note: 'Notes',
        } as PutProjectUpdateDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<ProjectUpdateDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Post()
  async post(
    @Body() body: PostProjectUpdateDto,
  ): Promise<BaseResponse<ProjectUpdateDto>> {
    const result = await this.productUpdateService.create(body);
    await this.productService.extendDeadline(body.projectId, 14);

    return new BaseResponse<ProjectUpdateDto>(
      200,
      text.RESPONSE_SUCCESS,
      result,
    );
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update product cost data' })
  @ApiBody({
    type: PutProjectUpdateDto,
    examples: {
      a: {
        summary: 'Success update product Update',
        value: {
          projectId: 'uuid',
          status: ProjectStatus.LEAD,
          date: 0,
          note: 'Notes',
        } as PutProjectUpdateDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<ProjectUpdateDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Put('/:id')
  async put(
    @Param('id') id: string,
    @Body() body: PutProjectUpdateDto,
  ): Promise<BaseResponse<ProjectUpdateDto>> {
    const result = await this.productUpdateService.update(id, body);
    await this.productService.extendDeadline(id, 14);

    return new BaseResponse<ProjectUpdateDto>(
      200,
      text.RESPONSE_SUCCESS,
      result,
    );
  }

  @ApiOperation({ summary: 'Get list of product cost' })
  @ApiResponse({
    type: BaseResponse<PagingResponse<ProjectUpdateDto>>,
    status: 200,
  })
  @UsePipes(ValidationPipe)
  @Get()
  async get(
    @Query() body: GetProjectUpdateDto,
  ): Promise<BaseResponse<PagingResponse<ProjectUpdateDto>>> {
    const result = await this.productUpdateService.read(body);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete product cost by id' })
  @ApiResponse({ type: BaseResponse<null>, status: 200 })
  @UsePipes(ValidationPipe)
  @Delete('/:id')
  async delete(@Param('id') id: string): Promise<BaseResponse<null>> {
    await this.productUpdateService.remove(id);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, null);
  }
}
