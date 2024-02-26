import {
  Controller,
  Get,
  Body,
  UsePipes,
  ValidationPipe,
  UseGuards,
  Param,
  Put,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { SettingService } from './setting.service';
import { SettingDto, SaveSettingDto } from 'src/dto/setting.dto';
import { SessionGuard } from '../../auth/session.guard';
import { BaseResponse } from 'src/utils/response';
import { text } from 'src/constant/text';

@ApiTags('setting')
@Controller('api/setting')
export class SettingController {
  constructor(private readonly settingService: SettingService) {}

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update setting data' })
  @ApiBody({ type: SaveSettingDto })
  @ApiResponse({ type: BaseResponse<void>, status: 200 })
  @UsePipes(ValidationPipe)
  @Put()
  async put(@Body() body: SaveSettingDto[]): Promise<BaseResponse<void>> {
    await this.settingService.save(body);

    return new BaseResponse<void>(200, text.RESPONSE_SUCCESS, null);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get list of settings' })
  @ApiResponse({ type: BaseResponse<SettingDto[]>, status: 200 })
  @UsePipes(ValidationPipe)
  @Get()
  async get(): Promise<BaseResponse<SettingDto[]>> {
    const result = await this.settingService.read();

    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }

  @UseGuards(SessionGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get setting detail by setting key' })
  @ApiResponse({ type: BaseResponse<SettingDto>, status: 200 })
  @UsePipes(ValidationPipe)
  @Get('/:key')
  async detail(@Param('key') key: string): Promise<BaseResponse<SettingDto>> {
    const result = await this.settingService.findOneByKey(key);
    return new BaseResponse(200, text.RESPONSE_SUCCESS, result);
  }
}
