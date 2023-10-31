import {
  Controller,
  Get,
  UsePipes,
  ValidationPipe,
  Param,
  Query,
} from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { text } from 'src/constant/text';
import { PagingResponse } from 'src/utils/dto';
import { BaseResponse } from 'src/utils/response';
import { ProductTierDto, GetProductTierDto } from 'src/dto/product-tier.dto';
import { ProductTierService } from './tier.service';

@ApiTags('product-tier')
@Controller('api/product-tier')
export class ProductTierController {
  constructor(private readonly productTierService: ProductTierService) {}

  @ApiOperation({ summary: 'Get list of product categories' })
  @ApiResponse({
    type: BaseResponse<PagingResponse<ProductTierDto>>,
    status: 200,
  })
  @UsePipes(ValidationPipe)
  @Get()
  async get(
    @Query() body: GetProductTierDto,
  ): Promise<BaseResponse<PagingResponse<ProductTierDto>>> {
    const result = await this.productTierService.read(body);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }

  @ApiOperation({ summary: 'Get product tier detail by id' })
  @ApiResponse({ type: BaseResponse<ProductTierDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Get('/:id')
  async detailProductTier(
    @Param('id') id: string,
  ): Promise<BaseResponse<ProductTierDto>> {
    const result = await this.productTierService.findOneById(id);
    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }
}
