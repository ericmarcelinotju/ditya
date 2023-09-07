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
import { ClientService } from './client.service';
import {
  ClientDto,
  PostClientDto,
  GetClientDto,
  PutClientDto,
} from 'src/dto/client.dto';
import { SessionGuard } from '../../auth/session.guard';
import { BaseResponse } from 'src/utils/response';
import { text } from 'src/constant/text';
import { PagingResponse } from 'src/utils/dto';

@ApiTags('client')
@Controller('api/client')
export class ClientController {
  constructor(private readonly clientService: ClientService) {}

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Creates new client' })
  @ApiBody({
    type: PostClientDto,
    examples: {
      a: {
        summary: 'Success create new client',
        value: {
          code: 'C001',
          name: 'Client 001',
          company_type: 'education',
          purchase_type: 'contract',
          credit: 1000000,
          phone_number: '0172121212',
          email: 'client@client.com',
          website: 'client.com',
          address: '',
          province: '',
          city: '',
          district: '',
          sub_district: '',
          postal_code: '',
          coordinates: [10, 10],
        } as PostClientDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<ClientDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Post()
  async post(@Body() body: PostClientDto): Promise<BaseResponse<ClientDto>> {
    const result = await this.clientService.create(body);

    return new BaseResponse<ClientDto>(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update client data' })
  @ApiBody({
    type: PutClientDto,
    examples: {
      a: {
        summary: 'Success create new client',
        value: {
          id: 'uuid',
          code: 'C001',
          name: 'Client 001',
          company_type: 'education',
          purchase_type: 'contract',
          credit: 1000000,
          phone_number: '0172121212',
          email: 'client@client.com',
          website: 'client.com',
          address: '',
          province: '',
          city: '',
          district: '',
          sub_district: '',
          postal_code: '',
          coordinates: [10, 10],
        } as PutClientDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<ClientDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Put('/:id')
  async put(
    @Param('id') id: string,
    @Body() body: PutClientDto,
  ): Promise<BaseResponse<ClientDto>> {
    const result = await this.clientService.update(id, body);

    return new BaseResponse<ClientDto>(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get list of clients' })
  @ApiResponse({
    type: BaseResponse<PagingResponse<ClientDto>>,
    status: 200,
  })
  @UsePipes(ValidationPipe)
  @Get()
  async get(
    @Query() body: GetClientDto,
  ): Promise<BaseResponse<PagingResponse<ClientDto>>> {
    const result = await this.clientService.read(body);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get list of clients' })
  @ApiResponse({ type: BaseResponse<null>, status: 200 })
  @UsePipes(ValidationPipe)
  @Delete('/:id')
  async delete(@Param('id') id: string): Promise<BaseResponse<null>> {
    await this.clientService.remove(id);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, null);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get client detail by id' })
  @ApiResponse({ type: BaseResponse<ClientDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Get('/:id')
  async detail(@Param('id') id: string): Promise<BaseResponse<ClientDto>> {
    const result = await this.clientService.findOneById(id);
    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }
}
