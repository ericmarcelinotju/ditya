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
  UploadedFile,
  UseInterceptors,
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
  ConfirmClientDTO,
} from 'src/dto/client.dto';
import { SessionGuard } from '../../auth/session.guard';
import { BaseResponse } from 'src/utils/response';
import { text } from 'src/constant/text';
import { PagingResponse } from 'src/utils/dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { defaultStorage } from 'src/config/uploadStorage';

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
          companyType: 'education',
          purchaseType: 'contract',
          credit: 1000000,
          phoneNumber: '0172121212',
          email: 'client@client.com',
          website: 'client.com',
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
          code: 'C001',
          name: 'Client 001',
          companyType: 'education',
          purchaseType: 'contract',
          credit: 1000000,
          phoneNumber: '0172121212',
          email: 'client@client.com',
          website: 'client.com',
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

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'import new client' })
  @ApiResponse({ type: BaseResponse<PostClientDto[]>, status: 200 })
  @UseInterceptors(
    FileInterceptor('file', { storage: defaultStorage('client') }),
  )
  @UsePipes(ValidationPipe)
  @Post('import')
  async importClient(
    @UploadedFile() file?: Express.Multer.File,
  ): Promise<BaseResponse<PostClientDto[]>> {
    const result = await this.clientService.import(file.path);

    return new BaseResponse<PostClientDto[]>(
      200,
      text.RESPONSE_SUCCESS,
      result,
    );
  }
  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'import new client' })
  @ApiResponse({ type: BaseResponse<ClientDto[]>, status: 200 })
  @UsePipes(ValidationPipe)
  @Post('confirm')
  async confirmImportClient(
    @Body() body: ConfirmClientDTO[],
  ): Promise<BaseResponse<ClientDto[]>> {
    const result = await this.clientService.confirmImport(body);

    return new BaseResponse<ClientDto[]>(200, text.RESPONSE_SUCCESS, result);
  }
}
