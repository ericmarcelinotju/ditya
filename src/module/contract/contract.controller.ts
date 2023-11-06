import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  UploadedFile,
  UseGuards,
  UseInterceptors,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ContractService } from './contract.service';
import { SessionGuard } from 'src/auth/session.guard';
import { BaseResponse } from 'src/utils/response';
import {
  ContractDto,
  GetContractDto,
  PostContractDto,
  PutContractDto,
} from 'src/dto/contract.dto';
import { text } from 'src/constant/text';
import { PagingResponse } from 'src/utils/dto';
import { unlinkSync } from 'fs';
import { FileInterceptor } from '@nestjs/platform-express';
import { defaultStorage } from 'src/config/uploadStorage';

@ApiTags('contract')
@Controller('api/contract')
export class ContractController {
  constructor(private readonly contractService: ContractService) {}

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Creates new contract' })
  @ApiBody({
    type: PostContractDto,
  })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileInterceptor('attachment', { storage: defaultStorage('product') }),
  )
  @ApiResponse({ type: BaseResponse<ContractDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Post()
  async post(
    @Body() body: PostContractDto,
    @UploadedFile()
    attachment?: Express.Multer.File,
  ): Promise<BaseResponse<ContractDto>> {
    try {
      const result = await this.contractService.create(body, attachment.path);
      return new BaseResponse<ContractDto>(200, text.RESPONSE_SUCCESS, result);
    } catch (err) {
      if (attachment) {
        unlinkSync(attachment.path);
      }
      throw err;
    }
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update contract data' })
  @ApiConsumes('multipart/form-data')
  @UseInterceptors(
    FileInterceptor('attachment', { storage: defaultStorage('product') }),
  )
  @ApiBody({
    type: PutContractDto,
  })
  @ApiResponse({ type: BaseResponse<PutContractDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Put('/:id')
  async put(
    @Param('id') id: string,
    @Body() body: PutContractDto,
    @UploadedFile()
    attachment?: Express.Multer.File,
  ): Promise<BaseResponse<ContractDto>> {
    try {
      const result = await this.contractService.update(
        id,
        body,
        attachment.path,
      );

      return new BaseResponse<ContractDto>(200, text.RESPONSE_SUCCESS, result);
    } catch (err) {
      if (attachment) {
        unlinkSync(attachment.path);
      }
      throw err;
    }
  }

  @ApiOperation({ summary: 'Get list of contract' })
  @ApiResponse({
    type: BaseResponse<PagingResponse<ContractDto>>,
    status: 200,
  })
  @UsePipes(ValidationPipe)
  @Get()
  async get(
    @Query() body: GetContractDto,
  ): Promise<BaseResponse<PagingResponse<ContractDto>>> {
    const result = await this.contractService.read(body);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete contract by id' })
  @ApiResponse({ type: BaseResponse<null>, status: 200 })
  @UsePipes(ValidationPipe)
  @Delete('/:id')
  async delete(@Param('id') id: string): Promise<BaseResponse<null>> {
    await this.contractService.remove(id);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, null);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get contract by id' })
  @ApiResponse({ type: BaseResponse<ContractDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Get('/:id')
  async detail(@Param('id') id: string): Promise<BaseResponse<ContractDto>> {
    const result = await this.contractService.findOneById(id);
    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }
}
