import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
  UseGuards,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { ContractProductService } from './product.service';
import { SessionGuard } from 'src/auth/session.guard';
import {
  ContractProductDto,
  GetContractProductDto,
  PostContractProductDto,
  PutContractProductDto,
} from 'src/dto/contract-product.dto';
import { BaseResponse } from 'src/utils/response';
import { text } from 'src/constant/text';
import { PutContractDto } from 'src/dto/contract.dto';
import { PagingResponse } from 'src/utils/dto';

@ApiTags('contract')
@Controller('api/contract-product')
export class ContractProductController {
  constructor(
    private readonly contractProductService: ContractProductService,
  ) {}

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Creates new contract' })
  @ApiBody({
    type: PostContractProductDto,
  })
  @ApiResponse({ type: BaseResponse<ContractProductDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Post()
  async post(
    @Body() body: PostContractProductDto,
  ): Promise<BaseResponse<ContractProductDto>> {
    const result = await this.contractProductService.create(body);

    return new BaseResponse<ContractProductDto>(
      200,
      text.RESPONSE_SUCCESS,
      result,
    );
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update contract data' })
  @ApiBody({
    type: PutContractProductDto,
  })
  @ApiResponse({ type: BaseResponse<PutContractProductDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Put('/:id')
  async put(
    @Param('id') id: string,
    @Body() body: PutContractProductDto,
  ): Promise<BaseResponse<ContractProductDto>> {
    const result = await this.contractProductService.update(id, body);

    return new BaseResponse<ContractProductDto>(
      200,
      text.RESPONSE_SUCCESS,
      result,
    );
  }

  @ApiOperation({ summary: 'Get list of contract' })
  @ApiResponse({
    type: BaseResponse<PagingResponse<ContractProductDto>>,
    status: 200,
  })
  @UsePipes(ValidationPipe)
  @Get()
  async get(
    @Query() body: GetContractProductDto,
  ): Promise<BaseResponse<PagingResponse<ContractProductDto>>> {
    const result = await this.contractProductService.read(body);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete contract by id' })
  @ApiResponse({ type: BaseResponse<null>, status: 200 })
  @UsePipes(ValidationPipe)
  @Delete('/:id')
  async delete(@Param('id') id: string): Promise<BaseResponse<null>> {
    await this.contractProductService.remove(id);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, null);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get contract product by id' })
  @ApiResponse({ type: BaseResponse<ContractProductDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Get('/:id')
  async detail(
    @Param('id') id: string,
  ): Promise<BaseResponse<ContractProductDto>> {
    const result = await this.contractProductService.findOneById(id);
    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }
}
