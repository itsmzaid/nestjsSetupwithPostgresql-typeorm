export class ApiError extends Error {
  statusCode: number;
  success: boolean = false;
  errors: any[];
  data: any = null;

  constructor(
    statusCode: number,
    message = 'Something went wrong',
    errors: any[] = [],
    stack = '',
  ) {
    super(message);
    this.statusCode = statusCode;
    this.message = message;
    this.errors = errors;

    if (stack) {
      this.stack = stack;
    } else {
      Error.captureStackTrace(this, this.constructor);
    }
  }
}
