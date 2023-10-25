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
  ProjectCostDto,
  PostProjectCostDto,
  GetProjectCostDto,
  PutProjectCostDto,
} from 'src/dto/project-cost.dto';
import { ProjectCostService } from './cost.service';

@ApiTags('project-cost')
@Controller('api/project-cost')
export class ProjectCostController {
  constructor(private readonly productCostService: ProjectCostService) {}

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Creates new product category' })
  @ApiBody({ type: PostProjectCostDto })
  @ApiResponse({ type: BaseResponse<ProjectCostDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Post()
  async post(
    @Body() body: PostProjectCostDto,
  ): Promise<BaseResponse<ProjectCostDto>> {
    const result = await this.productCostService.create(body);

    return new BaseResponse<ProjectCostDto>(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update product cost data' })
  @ApiBody({
    type: PutProjectCostDto,
    examples: {
      a: {
        summary: 'Success update product Cost',
        value: {
          name: 'ProjectCost Mall BCD',
        } as PutProjectCostDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<ProjectCostDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Put('/:id')
  async put(
    @Param('id') id: string,
    @Body() body: PutProjectCostDto,
  ): Promise<BaseResponse<ProjectCostDto>> {
    const result = await this.productCostService.update(id, body);

    return new BaseResponse<ProjectCostDto>(200, text.RESPONSE_SUCCESS, result);
  }

  @ApiOperation({ summary: 'Get list of product cost' })
  @ApiResponse({
    type: BaseResponse<PagingResponse<ProjectCostDto>>,
    status: 200,
  })
  @UsePipes(ValidationPipe)
  @Get()
  async get(
    @Query() body: GetProjectCostDto,
  ): Promise<BaseResponse<PagingResponse<ProjectCostDto>>> {
    console.log(body);
    const result = await this.productCostService.read(body);
    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete product cost by id' })
  @ApiResponse({ type: BaseResponse<null>, status: 200 })
  @UsePipes(ValidationPipe)
  @Delete('/:id')
  async delete(@Param('id') id: string): Promise<BaseResponse<null>> {
    await this.productCostService.remove(id);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, null);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get project detail by id' })
  @ApiResponse({ type: BaseResponse<ProjectCostDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Get('/:id')
  async detail(@Param('id') id: string): Promise<BaseResponse<ProjectCostDto>> {
    const result = await this.productCostService.findOneById(id);
    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }
}
