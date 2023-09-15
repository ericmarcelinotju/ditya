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
import { VariantService } from './variant.service';
import { SessionGuard } from '../../auth/session.guard';
import { BaseResponse } from 'src/utils/response';
import { text } from 'src/constant/text';
import { PagingResponse } from 'src/utils/dto';
import {
  GetVariantDto,
  PostVariantDto,
  VariantDto,
  PutVariantDto,
} from 'src/dto/variant.dto';

@ApiTags('variant')
@Controller('api/variant')
export class VariantController {
  constructor(private readonly variantService: VariantService) {}

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Creates new variant' })
  @ApiBody({
    type: PostVariantDto,
    examples: {
      a: {
        summary: 'Success create new project',
        value: {
          name: 'Variant Option1',
          categoryId: 'uuid',
        } as PostVariantDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<VariantDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Post()
  async post(@Body() body: PostVariantDto): Promise<BaseResponse<VariantDto>> {
    const result = await this.variantService.create(body);

    return new BaseResponse<VariantDto>(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update project data' })
  @ApiBody({
    type: PutVariantDto,
    examples: {
      a: {
        summary: 'Success update project',
        value: {
          name: 'Variant Option2',
          categoryId: 'thisisuuid',
        } as PutVariantDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<VariantDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Put('/:id')
  async put(
    @Param('id') id: string,
    @Body() body: PutVariantDto,
  ): Promise<BaseResponse<VariantDto>> {
    const result = await this.variantService.update(id, body);

    return new BaseResponse<VariantDto>(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get list of projects' })
  @ApiResponse({
    type: BaseResponse<PagingResponse<VariantDto>>,
    status: 200,
  })
  @UsePipes(ValidationPipe)
  @Get()
  async get(
    @Query() body: GetVariantDto,
  ): Promise<BaseResponse<PagingResponse<VariantDto>>> {
    const result = await this.variantService.read(body);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get variant by id' })
  @ApiResponse({ type: BaseResponse<null>, status: 200 })
  @UsePipes(ValidationPipe)
  @Delete('/:id')
  async delete(@Param('id') id: string): Promise<BaseResponse<null>> {
    await this.variantService.remove(id);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, null);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get variant detail by id' })
  @ApiResponse({ type: BaseResponse<VariantDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Get('/:id')
  async detail(@Param('id') id: string): Promise<BaseResponse<VariantDto>> {
    const result = await this.variantService.findOneById(id);
    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }
}
