import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { DashboardService } from './dashboard.service';
import {
  Controller,
  Get,
  Query,
  Req,
  UseGuards,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';
import { PagingResponse } from 'src/utils/dto';
import { BaseResponse } from 'src/utils/response';
import { SessionGuard } from 'src/auth/session.guard';
import { text } from 'src/constant/text';
import { DashboardDto } from 'src/dto/dashboard.dto';
import { Request } from 'express';
import { getUser } from 'src/utils/request';

@ApiTags('dashboard')
@Controller('api/dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get list of clients' })
  @ApiResponse({
    type: BaseResponse<DashboardDto>,
    status: 200,
  })
  @UsePipes(ValidationPipe)
  @Get()
  async get(@Req() req: Request): Promise<BaseResponse<DashboardDto>> {
    const user = getUser(req);
    const result = await this.dashboardService.read(user);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }
}
