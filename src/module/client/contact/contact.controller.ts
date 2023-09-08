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
import { ClientContactService } from './contact.service';
import {
  ClientContactDto,
  PostClientContactDto,
  GetClientContactDto,
  PutClientContactDto,
} from 'src/dto/client-contact.dto';
import { SessionGuard } from 'src/auth/session.guard';
import { BaseResponse } from 'src/utils/response';
import { text } from 'src/constant/text';
import { PagingResponse } from 'src/utils/dto';

@ApiTags('client')
@Controller('api/client/contact')
export class ClientContactController {
  constructor(private readonly clientContactService: ClientContactService) {}

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Creates new client' })
  @ApiBody({
    type: PostClientContactDto,
    examples: {
      a: {
        summary: 'Success create new client',
        value: {
          name: 'ClientContact 001',
          division: 'purchasing',
          phone_number: '0172121212',
          email: 'client@client.com',
        } as PostClientContactDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<ClientContactDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Post()
  async post(
    @Body() body: PostClientContactDto,
  ): Promise<BaseResponse<ClientContactDto>> {
    const result = await this.clientContactService.create(body);

    return new BaseResponse<ClientContactDto>(
      200,
      text.RESPONSE_SUCCESS,
      result,
    );
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update client data' })
  @ApiBody({
    type: PutClientContactDto,
    examples: {
      a: {
        summary: 'Success create new client',
        value: {
          id: 'uuid',
          name: 'ClientContact 001',
          division: 'sales',
          phone_number: '0172121212',
          email: 'client@client.com',
        } as PutClientContactDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<ClientContactDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Put('/:id')
  async put(
    @Param('id') id: string,
    @Body() body: PutClientContactDto,
  ): Promise<BaseResponse<ClientContactDto>> {
    const result = await this.clientContactService.update(id, body);

    return new BaseResponse<ClientContactDto>(
      200,
      text.RESPONSE_SUCCESS,
      result,
    );
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get list of clients' })
  @ApiResponse({
    type: BaseResponse<PagingResponse<ClientContactDto>>,
    status: 200,
  })
  @UsePipes(ValidationPipe)
  @Get()
  async get(
    @Query() body: GetClientContactDto,
  ): Promise<BaseResponse<PagingResponse<ClientContactDto>>> {
    const result = await this.clientContactService.read(body);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get list of clients' })
  @ApiResponse({ type: BaseResponse<null>, status: 200 })
  @UsePipes(ValidationPipe)
  @Delete('/:id')
  async delete(@Param('id') id: string): Promise<BaseResponse<null>> {
    await this.clientContactService.remove(id);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, null);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get client detail by id' })
  @ApiResponse({ type: BaseResponse<ClientContactDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Get('/:id')
  async detail(
    @Param('id') id: string,
  ): Promise<BaseResponse<ClientContactDto>> {
    const result = await this.clientContactService.findOneById(id);
    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }
}
