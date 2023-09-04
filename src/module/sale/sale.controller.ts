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
import { SaleService } from './sale.service';
import { SaleDto, PostSaleDto, GetSaleDto, PutSaleDto } from 'src/dto/sale.dto';
import { SessionGuard } from '../../auth/session.guard';
import { BaseResponse } from 'src/utils/response';
import { text } from 'src/constant/text';
import { PagingResponse } from 'src/utils/dto';

@ApiTags('division')
@Controller('api/division')
export class SaleController {
  constructor(private readonly saleService: SaleService) {}

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Creates new sale' })
  @ApiBody({
    type: PostSaleDto,
    examples: {
      a: {
        summary: 'Success create new sale',
        value: {
          code: 'DVS003',
          name: 'Sale 3',
          clientId: 'somerandomuuid',
          projectId: 'somerandomuuid',
        } as PostSaleDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<SaleDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Post()
  async post(@Body() body: PostSaleDto): Promise<BaseResponse<SaleDto>> {
    const result = await this.saleService.create(body);

    return new BaseResponse<SaleDto>(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update sale data' })
  @ApiBody({
    type: PutSaleDto,
    examples: {
      a: {
        summary: 'Success update sale',
        value: {
          id: 'uuid',
          code: 'DVS003',
          name: 'Sale 3',
          clientId: 'somerandomuuid',
          projectId: 'somerandomuuid',
        } as PutSaleDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<SaleDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Put('/:id')
  async put(
    @Param('id') id: string,
    @Body() body: PutSaleDto,
  ): Promise<BaseResponse<SaleDto>> {
    const result = await this.saleService.update(id, body);

    return new BaseResponse<SaleDto>(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get list of divisions' })
  @ApiResponse({
    type: BaseResponse<PagingResponse<SaleDto>>,
    status: 200,
  })
  @UsePipes(ValidationPipe)
  @Get()
  async get(
    @Query() body: GetSaleDto,
  ): Promise<BaseResponse<PagingResponse<SaleDto>>> {
    const result = await this.saleService.read(body);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get list of sales' })
  @ApiResponse({ type: BaseResponse<null>, status: 200 })
  @UsePipes(ValidationPipe)
  @Delete('/:id')
  async delete(@Param('id') id: string): Promise<BaseResponse<null>> {
    await this.saleService.remove(id);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, null);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get sale detail by id' })
  @ApiResponse({ type: BaseResponse<SaleDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Get('/:id')
  async detail(@Param('id') id: string): Promise<BaseResponse<SaleDto>> {
    const result = await this.saleService.findOneById(id);
    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }
}
