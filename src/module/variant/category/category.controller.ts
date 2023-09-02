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
  Req,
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
  VariantCategoryDto,
  PostVariantCategoryDto,
  GetVariantCategoryDto,
  PutVariantCategoryDto,
} from 'src/dto/variant-category.dto';
import { VariantCategoryService } from './category.service';

@ApiTags('variant-category')
@Controller('api/variant/category')
export class VariantCategoryController {
  constructor(
    private readonly variantCategoryService: VariantCategoryService,
  ) {}

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Creates new variant category' })
  @ApiBody({ type: PostVariantCategoryDto })
  @ApiResponse({ type: BaseResponse<VariantCategoryDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Post()
  async post(
    @Body() body: PostVariantCategoryDto,
  ): Promise<BaseResponse<VariantCategoryDto>> {
    const result = await this.variantCategoryService.create(body);

    return new BaseResponse<VariantCategoryDto>(
      200,
      text.RESPONSE_SUCCESS,
      result,
    );
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update variant category data' })
  @ApiBody({
    type: PutVariantCategoryDto,
    examples: {
      a: {
        summary: 'Success update variant category name',
        value: {
          name: 'Size',
        } as PutVariantCategoryDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<VariantCategoryDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Put('/:id')
  async put(
    @Param('id') id: string,
    @Body() body: PutVariantCategoryDto,
  ): Promise<BaseResponse<VariantCategoryDto>> {
    const result = await this.variantCategoryService.update(id, body);

    return new BaseResponse<VariantCategoryDto>(
      200,
      text.RESPONSE_SUCCESS,
      result,
    );
  }

  @ApiOperation({ summary: 'Get list of variant categories' })
  @ApiResponse({
    type: BaseResponse<PagingResponse<VariantCategoryDto>>,
    status: 200,
  })
  @UsePipes(ValidationPipe)
  @Get()
  async get(
    @Query() body: GetVariantCategoryDto,
  ): Promise<BaseResponse<PagingResponse<VariantCategoryDto>>> {
    const result = await this.variantCategoryService.read(body);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete variant category by id' })
  @ApiResponse({ type: BaseResponse<null>, status: 200 })
  @UsePipes(ValidationPipe)
  @Delete('/:id')
  async delete(@Param('id') id: string): Promise<BaseResponse<null>> {
    await this.variantCategoryService.remove(id);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, null);
  }
}
