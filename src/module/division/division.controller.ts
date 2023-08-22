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
import { DivisionService } from './division.service';
import {
  DivisionDto,
  PostDivisionDto,
  GetDivisionDto,
  PutDivisionDto,
} from 'src/dto/division.dto';
import { SessionGuard } from '../../auth/session.guard';
import { BaseResponse } from 'src/utils/response';
import { text } from 'src/constant/text';
import { PagingResponse } from 'src/utils/dto';

@ApiTags('division')
@Controller('api/division')
export class DivisionController {
  constructor(private readonly divisionService: DivisionService) {}

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Creates new division' })
  @ApiBody({
    type: PostDivisionDto,
    examples: {
      a: {
        summary: 'Success create new division',
        value: {
          number: 'DVS003',
          name: 'Division 3',
        } as PostDivisionDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<DivisionDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Post()
  async post(
    @Body() body: PostDivisionDto,
  ): Promise<BaseResponse<DivisionDto>> {
    const result = await this.divisionService.create(body);

    return new BaseResponse<DivisionDto>(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update division data' })
  @ApiBody({
    type: PutDivisionDto,
    examples: {
      a: {
        summary: 'Success create new division',
        value: {
          number: 'DVS003',
          name: 'Divisi 3',
        } as PutDivisionDto,
      },
    },
  })
  @ApiResponse({ type: BaseResponse<DivisionDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Put('/:id')
  async put(
    @Param('id') id: string,
    @Body() body: PutDivisionDto,
  ): Promise<BaseResponse<DivisionDto>> {
    const result = await this.divisionService.update(id, body);

    return new BaseResponse<DivisionDto>(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get list of divisions' })
  @ApiResponse({
    type: BaseResponse<PagingResponse<DivisionDto>>,
    status: 200,
  })
  @UsePipes(ValidationPipe)
  @Get()
  async get(
    @Query() body: GetDivisionDto,
  ): Promise<BaseResponse<PagingResponse<DivisionDto>>> {
    const result = await this.divisionService.read(body);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get list of divisions' })
  @ApiResponse({ type: BaseResponse<null>, status: 200 })
  @UsePipes(ValidationPipe)
  @Delete('/:id')
  async delete(@Param('id') id: string): Promise<BaseResponse<null>> {
    await this.divisionService.remove(id);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, null);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get division detail by id' })
  @ApiResponse({ type: BaseResponse<DivisionDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Get('/:id')
  async detail(@Param('id') id: string): Promise<BaseResponse<DivisionDto>> {
    const result = await this.divisionService.findOneById(id);
    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }
}
