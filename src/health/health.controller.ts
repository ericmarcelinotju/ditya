import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { BaseResponse } from 'src/utils/response';
import { text } from 'src/constant/text';
import { ConfigService } from '@nestjs/config';

@ApiTags('health')
@Controller()
export class HealthController {
  constructor(private readonly configService: ConfigService) {}

  @ApiOperation({ summary: 'Check service health' })
  @ApiResponse({ type: BaseResponse<any>, status: 200 })
  @Get('/health')
  async health(): Promise<BaseResponse<any>> {
    return new BaseResponse<any>(200, text.RESPONSE_SUCCESS, null, {
      time: new Date(),
      version: process.env.npm_package_version,
      env: this.configService.get('NODE_ENV'),
    });
  }
}
