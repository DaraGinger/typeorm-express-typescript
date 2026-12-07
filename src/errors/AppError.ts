import { CustomError } from '../utils/response/custom-error/CustomError';
import { ErrorType } from '../utils/response/custom-error/types';

export class AppError extends CustomError {
  constructor(message: string, httpStatusCode = 400, errorType: ErrorType = 'Validation') {
    super(httpStatusCode, errorType, message, [message]);
  }
}
