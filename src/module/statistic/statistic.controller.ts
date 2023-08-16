import {
  Controller,
  Get,
  UsePipes,
  ValidationPipe,
  UseGuards,
  Req,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { Request } from 'express';
import { text } from 'src/constant/text';
import { SessionGuard } from 'src/auth/session.guard';
import { PagingResponse } from 'src/utils/dto';
import { BaseResponse } from 'src/utils/response';
import { UserStatisticDto, OrderStatisticDto } from 'src/dto/statistic.dto';
import { StatisticService } from './statistic.service';

@ApiTags('statistic')
@Controller('api/statistic')
export class StatisticController {
  constructor(private readonly statisticService: StatisticService) {}

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get user statistics' })
  @ApiResponse({
    type: BaseResponse<PagingResponse<UserStatisticDto>>,
    status: 200,
  })
  @UsePipes(ValidationPipe)
  @Get('/user')
  async user(@Req() req: Request): Promise<BaseResponse<UserStatisticDto>> {
    const result = await this.statisticService.getTotalUsers();

    return new BaseResponse(200, text.RESPONSE_SUCCESS, null, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get order statistics' })
  @ApiResponse({
    type: BaseResponse<PagingResponse<OrderStatisticDto>>,
    status: 200,
  })
  @UsePipes(ValidationPipe)
  @Get('/order')
  async order(@Req() req: Request): Promise<BaseResponse<OrderStatisticDto>> {
    const result = await this.statisticService.getTotalOrders();

    return new BaseResponse(200, text.RESPONSE_SUCCESS, null, result);
  }
}
