export class BaseResponse<T> {
  code: number;
  message: string;
  displayMessage: string;
  result: T;

  constructor(
    statusCode: number,
    message: string,
    displayMessage: string,
    result: T,
  ) {
    this.code = statusCode;
    this.message = message;

    if (displayMessage) {
      this.displayMessage = displayMessage;
    }

    if (result != null) {
      this.result = result;
    }
  }
}
