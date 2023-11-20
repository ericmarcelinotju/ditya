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
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { text } from 'src/constant/text';
import { SessionGuard } from 'src/auth/session.guard';
import { PagingResponse } from 'src/utils/dto';
import { BaseResponse } from 'src/utils/response';
import {
  ProductDto,
  PostProductDto,
  GetProductDto,
  PutProductDto,
  AddVariantDto,
  ConfirmProductDto,
} from 'src/dto/product.dto';
import { ProductService } from './product.service';
import { unlinkSync } from 'fs';
import { config } from 'src/config';
import { defaultStorage } from 'src/config/uploadStorage';

@ApiTags('product')
@Controller('api/product')
export class ProductController {
  constructor(private readonly productService: ProductService) {}

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Creates new product' })
  @ApiBody({ type: PostProductDto })
  @ApiResponse({ type: BaseResponse<ProductDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @UseInterceptors(
    FileInterceptor('image', { storage: defaultStorage('product') }),
  )
  @Post()
  async post(
    @Body() body: PostProductDto,
    @UploadedFile() image?: Express.Multer.File,
  ): Promise<BaseResponse<ProductDto>> {
    try {
      const result = await this.productService.create(body);

      return new BaseResponse<ProductDto>(200, text.RESPONSE_SUCCESS, result);
    } catch (err) {
      if (image) {
        unlinkSync(image.path);
      }
      throw err;
    }
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update product data' })
  @ApiBody({
    type: PutProductDto,
    examples: {
      a: {
        summary: 'Success update product name',
        value: {
          name: 'Product Mall BCD',
        } as PutProductDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<ProductDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @UseInterceptors(
    FileInterceptor('image', { storage: defaultStorage('product') }),
  )
  @Put('/:id')
  async put(
    @Param('id') id: string,
    @Body() body: PutProductDto,
    @UploadedFile() image?: Express.Multer.File,
  ): Promise<BaseResponse<ProductDto>> {
    let oldProduct: ProductDto;
    let result: ProductDto;
    try {
      result = await this.productService.update(id, body);
    } catch (err) {
      if (image) {
        unlinkSync(image.path);
      }
      throw err;
    }

    return new BaseResponse<ProductDto>(200, text.RESPONSE_SUCCESS, result);
  }

  @ApiOperation({ summary: 'Get list of products' })
  @ApiResponse({
    type: BaseResponse<PagingResponse<ProductDto>>,
    status: 200,
  })
  @UsePipes(ValidationPipe)
  @Get()
  async get(
    @Query() body: GetProductDto,
  ): Promise<BaseResponse<PagingResponse<ProductDto>>> {
    const result = await this.productService.read(body);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete product by id' })
  @ApiResponse({ type: BaseResponse<null>, status: 200 })
  @UsePipes(ValidationPipe)
  @Delete('/:id')
  async delete(@Param('id') id: string): Promise<BaseResponse<null>> {
    await this.productService.remove(id);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, null);
  }

  @ApiOperation({ summary: 'Get product detail by id' })
  @ApiResponse({ type: BaseResponse<ProductDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Get('/:id')
  async detail(@Param('id') id: string): Promise<BaseResponse<ProductDto>> {
    const result = await this.productService.findOneById(id);
    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Creates new product' })
  @ApiBody({ type: PostProductDto })
  @ApiResponse({ type: BaseResponse<ProductDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileInterceptor('file', { storage: defaultStorage('product') }),
  )
  @Post('/import/product')
  async importProduct(
    @UploadedFile() file?: Express.Multer.File,
  ): Promise<BaseResponse<PostProductDto[]>> {
    const result = await this.productService.import(file.path);

    unlinkSync(file.path);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'confirm import product' })
  @ApiBody({ type: ConfirmProductDto })
  @ApiResponse({ type: BaseResponse<ProductDto[]>, status: 200 })
  @UsePipes(ValidationPipe)
  @Post('/import/confirm')
  async confirmImportProduct(
    @Body() body: ConfirmProductDto[],
  ): Promise<BaseResponse<ProductDto[]>> {
    const result = await this.productService.confirmImport(body);

    return new BaseResponse<ProductDto[]>(200, text.RESPONSE_SUCCESS, result);
  }

  @ApiOperation({ summary: 'Get product detail by id' })
  @ApiResponse({ type: BaseResponse<ProductDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Post('/:id')
  async addProductVariant(
    @Param('id') id: string,
    @Body() body: AddVariantDto,
  ): Promise<BaseResponse<ProductDto>> {
    const result = await this.productService.addVariant(id, body);
    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }
}
