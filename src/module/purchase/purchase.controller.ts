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
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { PurchaseService } from './purchase.service';
import { SessionGuard } from '../../auth/session.guard';
import { BaseResponse } from 'src/utils/response';
import { text } from 'src/constant/text';
import { PagingResponse } from 'src/utils/dto';
import {
  GetPurchaseDto,
  PostPurchaseDto,
  PurchaseDto,
  PutPurchaseDto,
} from 'src/dto/purchase.dto';

@ApiTags('purchase')
@Controller('api/purchase')
export class PurchaseController {
  constructor(private readonly purchaseService: PurchaseService) {}

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Creates new purchase' })
  @ApiBody({
    type: PostPurchaseDto,
    examples: {
      a: {
        summary: 'Success create new purchase',
        value: {
          code: 'DVS003',
          note: 'NOTE',
          vendor: 'alfa',
          date: new Date(),
        } as PostPurchaseDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<PurchaseDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Post()
  async post(
    @Body() body: PostPurchaseDto,
  ): Promise<BaseResponse<PurchaseDto>> {
    const result = await this.purchaseService.create(body);

    return new BaseResponse<PurchaseDto>(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update purchase data' })
  @ApiBody({
    type: PutPurchaseDto,
    examples: {
      a: {
        summary: 'Success update purchase',
        value: {
          code: 'DVS003',
          note: 'NOTE',
          vendor: 'alfa',
          date: new Date(),
        } as PutPurchaseDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<PurchaseDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Put('/:id')
  async put(
    @Param('id') id: string,
    @Body() body: PutPurchaseDto,
  ): Promise<BaseResponse<PurchaseDto>> {
    const result = await this.purchaseService.update(id, body);

    return new BaseResponse<PurchaseDto>(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get list of purchases' })
  @ApiResponse({
    type: BaseResponse<PagingResponse<PurchaseDto>>,
    status: 200,
  })
  @UsePipes(ValidationPipe)
  @Get()
  async get(
    @Query() body: GetPurchaseDto,
  ): Promise<BaseResponse<PagingResponse<PurchaseDto>>> {
    const result = await this.purchaseService.read(body);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }

  // @UseGuards(SessionGuard)
  // @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete purchase by id' })
  @ApiResponse({ type: BaseResponse<null>, status: 200 })
  // @UsePipes(ValidationPipe)
  @Delete('/:id')
  async delete(@Param('id') id: string): Promise<BaseResponse<null>> {
    await this.purchaseService.remove(id);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, null);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get purchase detail by id' })
  @ApiResponse({ type: BaseResponse<PurchaseDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Get('/:id')
  async detail(@Param('id') id: string): Promise<BaseResponse<PurchaseDto>> {
    const result = await this.purchaseService.findOneById(id);
    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }
}
