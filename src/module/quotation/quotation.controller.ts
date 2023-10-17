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
import { QuotationService } from './quotation.service';
import { SessionGuard } from '../../auth/session.guard';
import { BaseResponse } from 'src/utils/response';
import { text } from 'src/constant/text';
import { PagingResponse } from 'src/utils/dto';
import {
  GetQuotationDto,
  PostQuotationDto,
  QuotationDto,
  PutQuotationDto,
} from 'src/dto/quotation.dto';
import { getUser } from 'src/utils/request';
import { Request } from 'express';

@ApiTags('quotation')
@Controller('api/quotation')
export class QuotationController {
  constructor(private readonly quotationService: QuotationService) {}

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Creates new quotation' })
  @ApiBody({
    type: PostQuotationDto,
    examples: {
      a: {
        summary: 'Success create new quotation',
        value: {
          code: 'QT003',
          date: 'YYYY-MM-DDThh:mm:ss',
          projectId: 'Project ID',
          quotationProducts: [],
        } as PostQuotationDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<QuotationDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Post()
  async post(
    @Body() body: PostQuotationDto,
  ): Promise<BaseResponse<QuotationDto>> {
    const result = await this.quotationService.create(body);

    return new BaseResponse<QuotationDto>(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update quotation data' })
  @ApiBody({
    type: PutQuotationDto,
    examples: {
      a: {
        summary: 'Success update quotation',
        value: {
          code: 'QT003',
          date: 'YYYY-MM-DDThh:mm:ss',
          projectId: 'Project ID',
          quotationProducts: [],
        } as PutQuotationDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<QuotationDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Put('/:id')
  async put(
    @Param('id') id: string,
    @Body() body: PutQuotationDto,
  ): Promise<BaseResponse<QuotationDto>> {
    const result = await this.quotationService.update(id, body);

    return new BaseResponse<QuotationDto>(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get list of quotations' })
  @ApiResponse({
    type: BaseResponse<PagingResponse<QuotationDto>>,
    status: 200,
  })
  @UsePipes(ValidationPipe)
  @Get()
  async get(
    @Query() body: GetQuotationDto,
  ): Promise<BaseResponse<PagingResponse<QuotationDto>>> {
    const result = await this.quotationService.read(body);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get divisions by id' })
  @ApiResponse({ type: BaseResponse<null>, status: 200 })
  @UsePipes(ValidationPipe)
  @Delete('/:id')
  async delete(@Param('id') id: string): Promise<BaseResponse<null>> {
    await this.quotationService.remove(id);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, null);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get quotation detail by id' })
  @ApiResponse({ type: BaseResponse<QuotationDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Get('/:id')
  async detail(@Param('id') id: string): Promise<BaseResponse<QuotationDto>> {
    const result = await this.quotationService.findOneById(id);
    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }
}
