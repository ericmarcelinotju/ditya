import { unlinkSync } from 'fs';
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  UseGuards,
  UsePipes,
  ValidationPipe,
  UploadedFile,
  UseInterceptors,
  Body,
  Param,
  Query,
  Req,
  ForbiddenException,
  UnprocessableEntityException,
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
import { FileInterceptor } from '@nestjs/platform-express';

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
          dateFrom: 'YYYY-MM-DDThh:mm:ss',
          dateTo: 'YYYY-MM-DDThh:mm:ss',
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
          dateFrom: 'YYYY-MM-DDThh:mm:ss',
          dateTo: 'YYYY-MM-DDThh:mm:ss',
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

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Approve quotation by manager' })
  @ApiResponse({ type: BaseResponse<null>, status: 200 })
  @UsePipes(ValidationPipe)
  @Post('/:id/approve-manager')
  async approveManager(
    @Req() req: Request,
    @Param('id') id: string,
  ): Promise<BaseResponse<null>> {
    // TODO : Validate must be manager use pipe
    const user = getUser(req);
    if (!user.role.isManager) {
      throw new ForbiddenException('user must be manager');
    }
    await this.quotationService.approveManager(id, user);

    return new BaseResponse<null>(200, text.RESPONSE_SUCCESS, null);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Approve quotation by client' })
  @ApiResponse({ type: BaseResponse<null>, status: 200 })
  @UsePipes(ValidationPipe)
  @UseInterceptors(FileInterceptor('attachment'))
  @Post('/:id/approve-client')
  async approveClient(
    @Param('id') id: string,
    @UploadedFile() attachment?: Express.Multer.File,
  ): Promise<BaseResponse<null>> {
    try {
      const quotation = await this.quotationService.findOneById(id);

      if (!quotation.approveManager) {
        throw new UnprocessableEntityException(
          'must approved by manager first',
        );
      }
      if (attachment) {
        await this.quotationService.approveClient(id, attachment.path);
      }
      return new BaseResponse<null>(200, text.RESPONSE_SUCCESS, null);
    } catch (err) {
      if (attachment) {
        unlinkSync(attachment.path);
      }
      throw err;
    }
  }
}
