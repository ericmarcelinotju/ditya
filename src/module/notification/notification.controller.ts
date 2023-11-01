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
import { NotificationService } from './notification.service';
import { SessionGuard } from '../../auth/session.guard';
import { BaseResponse } from 'src/utils/response';
import { text } from 'src/constant/text';
import { PagingResponse } from 'src/utils/dto';
import { GetNotificationDto, NotificationDto } from 'src/dto/notification.dto';

@ApiTags('notification')
@Controller('api/notification')
export class NotificationController {
  constructor(private readonly notificationService: NotificationService) {}

  // @UseGuards(SessionGuard)
  // @ApiBearerAuth()
  @ApiOperation({ summary: 'Get list of projects' })
  @ApiResponse({
    type: BaseResponse<PagingResponse<NotificationDto>>,
    status: 200,
  })
  // @UsePipes(ValidationPipe)
  @Get()
  async get(
    @Query() body: GetNotificationDto,
  ): Promise<BaseResponse<PagingResponse<NotificationDto>>> {
    const result = await this.notificationService.read(body);

    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }
}
