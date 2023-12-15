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
  ApiConsumes,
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
import { QuotationStatus } from 'src/constant/enum';
import { defaultStorage } from 'src/config/uploadStorage';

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
  @ApiResponse({ type: BaseResponse<void>, status: 200 })
  @ApiConsumes('multipart/form-data')
  @UsePipes(ValidationPipe)
  @UseInterceptors(
    FileInterceptor('attachment', { storage: defaultStorage('quotation') }),
  )
  @Post()
  async post(
    @Req() req: Request,
    @Body() body: PostQuotationDto,
    @UploadedFile() attachment?: Express.Multer.File,
  ): Promise<BaseResponse<void>> {
    try {
      if (attachment) {
        body.attachment = attachment.path;
      }
      const user = getUser(req);
      await this.quotationService.create(body, user);

      return new BaseResponse<void>(200, text.RESPONSE_SUCCESS, null);
    } catch (err) {
      if (attachment) {
        unlinkSync(attachment.path);
      }
      throw err;
    }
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
  @ApiResponse({ type: BaseResponse<void>, status: 200 })
  @ApiConsumes('multipart/form-data')
  @UsePipes(ValidationPipe)
  @UseInterceptors(
    FileInterceptor('attachment', { storage: defaultStorage('quotation') }),
  )
  @Put('/:id')
  async put(
    @Param('id') id: string,
    @Body() body: PutQuotationDto,
    @UploadedFile() attachment?: Express.Multer.File,
  ): Promise<BaseResponse<void>> {
    let oldQuotation: QuotationDto;

    try {
      oldQuotation = await this.quotationService.findOneById(id);

      if (attachment) {
        body.attachment = attachment.path;
      }
      await this.quotationService.update(id, body);

      if (
        attachment &&
        oldQuotation.attachment &&
        oldQuotation.attachment.length > 0
      ) {
        unlinkSync(oldQuotation.attachment);
      }

      return new BaseResponse<void>(200, text.RESPONSE_SUCCESS, null);
    } catch (err) {
      if (attachment) {
        unlinkSync(attachment.path);
      }
      throw err;
    }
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
  @ApiOperation({ summary: 'Send quotation to manager' })
  @ApiResponse({ type: BaseResponse<null>, status: 200 })
  @UsePipes(ValidationPipe)
  @Post('/:id/send')
  async send(@Param('id') id: string): Promise<BaseResponse<null>> {
    await this.quotationService.send(id);

    return new BaseResponse<null>(200, text.RESPONSE_SUCCESS, null);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Approve quotation by manager' })
  @ApiResponse({ type: BaseResponse<null>, status: 200 })
  @UsePipes(ValidationPipe)
  @Post('/:id/approve')
  async approve(
    @Req() req: Request,
    @Param('id') id: string,
  ): Promise<BaseResponse<null>> {
    // TODO : Validate must be manager use pipe
    const user = getUser(req);
    if (!user.role.isManager) {
      throw new ForbiddenException('user must be manager');
    }
    await this.quotationService.approve(id, user);

    return new BaseResponse<null>(200, text.RESPONSE_SUCCESS, null);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Approve quotation by client' })
  @ApiResponse({ type: BaseResponse<null>, status: 200 })
  @UsePipes(ValidationPipe)
  @UseInterceptors(
    FileInterceptor('attachment', { storage: defaultStorage('quotation') }),
  )
  @Post('/:id/accept')
  async accept(
    @Param('id') id: string,
    @UploadedFile() attachment?: Express.Multer.File,
  ): Promise<BaseResponse<null>> {
    try {
      if (attachment) {
        await this.quotationService.accept(id, attachment.path);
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
