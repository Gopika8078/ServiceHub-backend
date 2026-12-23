const AppError = require('./AppError');

class BadRequestError extends AppError {
  constructor(message = 'Bad request', errors) {
    super(message, { statusCode: 400, code: 'BAD_REQUEST', errors });
  }
}

class UnauthorizedError extends AppError {
  constructor(message = 'Authentication required', errors) {
    super(message, { statusCode: 401, code: 'UNAUTHORIZED', errors });
  }
}

class ForbiddenError extends AppError {
  constructor(message = 'You do not have permission to perform this action', errors) {
    super(message, { statusCode: 403, code: 'FORBIDDEN', errors });
  }
}

class NotFoundError extends AppError {
  constructor(message = 'Resource not found', errors) {
    super(message, { statusCode: 404, code: 'NOT_FOUND', errors });
  }
}

class ConflictError extends AppError {
  constructor(message = 'Resource conflict', errors) {
    super(message, { statusCode: 409, code: 'CONFLICT', errors });
  }
}

class UnprocessableError extends AppError {
  constructor(message = 'The request could not be processed', errors) {
    super(message, { statusCode: 422, code: 'UNPROCESSABLE_ENTITY', errors });
  }
}

class TooManyRequestsError extends AppError {
  constructor(message = 'Too many requests', errors) {
    super(message, { statusCode: 429, code: 'TOO_MANY_REQUESTS', errors });
  }
}

class NotImplementedError extends AppError {
  constructor(message = 'This endpoint is not implemented yet') {
    super(message, { statusCode: 501, code: 'NOT_IMPLEMENTED' });
  }
}

module.exports = {
  AppError,
  BadRequestError,
  UnauthorizedError,
  ForbiddenError,
  NotFoundError,
  ConflictError,
  UnprocessableError,
  TooManyRequestsError,
  NotImplementedError,
};
