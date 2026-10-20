export class ResponseModel<T = any> {
  status: boolean;
  data: T | null;
  message: string;
  errors: any;

  constructor(status: boolean, data: T | null = null, message: string = '', errors: any = null) {
    this.status = status;
    this.data = data;
    this.message = message;
    this.errors = errors;
  }

  static success<T>(data: T | null = null, message = 'Success'): ResponseModel<T> {
    return new ResponseModel<T>(true, data, message, null);
  }

  static error(message = 'Error', errors: any = null): ResponseModel<null> {
    return new ResponseModel<null>(false, null, message, errors);
  }
}
