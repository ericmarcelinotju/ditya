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
import { ClientAddressService } from './address.service';
import {
  ClientAddressDto,
  PostClientAddressDto,
  GetClientAddressDto,
  PutClientAddressDto,
} from 'src/dto/client-address.dto';
import { SessionGuard } from 'src/auth/session.guard';
import { BaseResponse } from 'src/utils/response';
import { text } from 'src/constant/text';
import { PagingResponse } from 'src/utils/dto';

@ApiTags('client')
@Controller('api/client/address')
export class ClientAddressController {
  constructor(private readonly clientAddressService: ClientAddressService) {}

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Creates new client' })
  @ApiBody({
    type: PostClientAddressDto,
    examples: {
      a: {
        summary: 'Success create new client',
        value: {
          name: 'ClientAddress 001',
          address: '',
          province: '',
          city: '',
          district: '',
          sub_district: '',
          postal_code: '',
          coordinates: [10, 10],
        } as PostClientAddressDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<ClientAddressDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Post()
  async post(
    @Body() body: PostClientAddressDto,
  ): Promise<BaseResponse<ClientAddressDto>> {
    const result = await this.clientAddressService.create(body);

    return new BaseResponse<ClientAddressDto>(
      200,
      text.RESPONSE_SUCCESS,
      result,
    );
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update client data' })
  @ApiBody({
    type: PutClientAddressDto,
    examples: {
      a: {
        summary: 'Success create new client',
        value: {
          id: 'uuid',
          name: 'ClientAddress 001',
          address: '',
          province: '',
          city: '',
          district: '',
          sub_district: '',
          postal_code: '',
          coordinates: [10, 10],
        } as PutClientAddressDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<ClientAddressDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Put('/:id')
  async put(
    @Param('id') id: string,
    @Body() body: PutClientAddressDto,
  ): Promise<BaseResponse<ClientAddressDto>> {
    const result = await this.clientAddressService.update(id, body);

    return new BaseResponse<ClientAddressDto>(
      200,
      text.RESPONSE_SUCCESS,
      result,
    );
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get list of clients' })
  @ApiResponse({
    type: BaseResponse<PagingResponse<ClientAddressDto>>,
    status: 200,
  })
  @UsePipes(ValidationPipe)
  @Get()
  async get(
    @Query() body: GetClientAddressDto,
  ): Promise<BaseResponse<PagingResponse<ClientAddressDto>>> {
    const result = await this.clientAddressService.read(body);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get list of clients' })
  @ApiResponse({ type: BaseResponse<null>, status: 200 })
  @UsePipes(ValidationPipe)
  @Delete('/:id')
  async delete(@Param('id') id: string): Promise<BaseResponse<null>> {
    await this.clientAddressService.remove(id);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, null);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get client detail by id' })
  @ApiResponse({ type: BaseResponse<ClientAddressDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Get('/:id')
  async detail(
    @Param('id') id: string,
  ): Promise<BaseResponse<ClientAddressDto>> {
    const result = await this.clientAddressService.findOneById(id);
    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }
}
