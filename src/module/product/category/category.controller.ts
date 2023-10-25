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
  ProductCategoryDto,
  PostProductCategoryDto,
  GetProductCategoryDto,
  PutProductCategoryDto,
} from 'src/dto/product-category.dto';
import { ProductCategoryService } from './category.service';
import { ProductDto } from 'src/dto/product.dto';

@ApiTags('product-category')
@Controller('api/product-category')
export class ProductCategoryController {
  constructor(private readonly productService: ProductCategoryService) {}

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Creates new product category' })
  @ApiBody({ type: PostProductCategoryDto })
  @ApiResponse({ type: BaseResponse<ProductCategoryDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Post()
  async post(
    @Body() body: PostProductCategoryDto,
  ): Promise<BaseResponse<ProductDto>> {
    const result = await this.productService.create(body);
    if (result == true)
      return new BaseResponse<ProductDto>(200, text.RESPONSE_SUCCESS, null);
    else return new BaseResponse<ProductDto>(400, result.detail, null);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update product category data' })
  @ApiBody({
    type: PutProductCategoryDto,
    examples: {
      a: {
        summary: 'Success update product name',
        value: {
          name: 'ProductCategory Mall BCD',
        } as PutProductCategoryDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<ProductCategoryDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Put('/:id')
  async put(
    @Param('id') id: string,
    @Body() body: PutProductCategoryDto,
  ): Promise<BaseResponse<ProductCategoryDto>> {
    const result = await this.productService.update(id, body);

    return new BaseResponse<ProductCategoryDto>(
      200,
      text.RESPONSE_SUCCESS,
      result,
    );
  }

  @ApiOperation({ summary: 'Get list of product categories' })
  @ApiResponse({
    type: BaseResponse<PagingResponse<ProductCategoryDto>>,
    status: 200,
  })
  @UsePipes(ValidationPipe)
  @Get()
  async get(
    @Query() body: GetProductCategoryDto,
  ): Promise<BaseResponse<PagingResponse<ProductCategoryDto>>> {
    const result = await this.productService.read(body);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete product category by id' })
  @ApiResponse({ type: BaseResponse<null>, status: 200 })
  @UsePipes(ValidationPipe)
  @Delete('/:id')
  async delete(@Param('id') id: string): Promise<BaseResponse<null>> {
    await this.productService.remove(id);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, null);
  }

  @ApiOperation({ summary: 'Get product category detail by id' })
  @ApiResponse({ type: BaseResponse<ProductCategoryDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Get('/:id')
  async detailProductCategory(
    @Param('id') id: string,
  ): Promise<BaseResponse<ProductCategoryDto>> {
    const result = await this.productService.findOneById(id);
    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }
}
