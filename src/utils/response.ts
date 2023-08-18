export class BaseResponse<T> {
  code: number;
  status: string;
  data: T;
  accessTime: Date;

  constructor(statusCode: number, status: string, data: T) {
    this.code = statusCode;
    this.status = status;

    if (data != null) {
      this.data = data;
    }
  }
}
