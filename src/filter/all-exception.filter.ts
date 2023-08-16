import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpStatus,
  HttpException,
  BadRequestException,
} from '@nestjs/common';
import { text } from 'src/constant/text';
import { BaseResponse } from 'src/utils/response';
import {
  CannotCreateEntityIdMapError,
  EntityNotFoundError,
  QueryFailedError,
} from 'typeorm';

@Catch()
export default class AllExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    console.error(exception);

    const ctx = host.switchToHttp();
    const response = ctx.getResponse();

    let httpStatus = 500;
    let errMessage = exception.toString();

    if (exception instanceof BadRequestException) {
      const message = (exception.getResponse() as any).message;
      httpStatus = exception.getStatus();
      errMessage = message || exception.message;
    } else if (exception instanceof HttpException) {
      httpStatus = exception.getStatus();
      errMessage = exception.message;
    } else if (
      exception instanceof QueryFailedError ||
      exception instanceof CannotCreateEntityIdMapError
    ) {
      httpStatus = HttpStatus.UNPROCESSABLE_ENTITY;
      errMessage = exception.message;
    } else if (exception instanceof EntityNotFoundError) {
      httpStatus = HttpStatus.NOT_FOUND;
      errMessage = 'Record not found';
    }

    const resp = new BaseResponse<string>(
      httpStatus,
      text.RESPONSE_FAILED,
      null,
      errMessage,
    );
    response.status(httpStatus).json(resp);
  }
}
