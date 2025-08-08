export class ApiResponse<T> {
  success: boolean;
  status: number;
  message: string;
  data: T;

  constructor(status: number, data: T, message = 'Success') {
    this.status = status;
    this.success = status < 400;
    this.message = message;
    this.data = data;
  }
}
