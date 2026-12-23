const { AppError } = require('../core/errors');
const { sendError } = require('../core/utils/apiResponse');
const logger = require('../config/logger');

function normalizeError(error) {
  if (error instanceof AppError) {
    return {
      statusCode: error.statusCode,
      message: error.message,
      errors: error.errors || [],
    };
  }

  if (error?.type === 'entity.parse.failed' || (error instanceof SyntaxError && error.status === 400 && 'body' in error)) {
    return {
      statusCode: 400,
      message: 'Malformed JSON body',
      errors: [],
    };
  }

  if (error?.name === 'SequelizeUniqueConstraintError') {
    return {
      statusCode: 409,
      message: 'A record with these details already exists',
      errors: [],
    };
  }

  if (error?.name === 'SequelizeValidationError') {
    return {
      statusCode: 400,
      message: 'Validation failed',
      errors: (error.errors || []).map((item) => ({
        field: item.path || 'request',
        message: item.message,
      })),
    };
  }

  if (error?.name === 'SequelizeForeignKeyConstraintError') {
    return {
      statusCode: 409,
      message: 'The request references a record that does not exist in this business',
      errors: [],
    };
  }

  if (
    [
      'SequelizeConnectionError',
      'SequelizeConnectionRefusedError',
      'SequelizeHostNotFoundError',
      'SequelizeConnectionTimedOutError',
      'SequelizeTimeoutError',
    ].includes(error?.name)
  ) {
    return {
      statusCode: 503,
      message: 'Service temporarily unavailable. Please try again later.',
      errors: [],
    };
  }

  return {
    statusCode: 500,
    message: 'Internal server error',
    errors: [],
  };
}

// Express recognises an error handler by its four arguments.
function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  const normalized = normalizeError(error);

  if (normalized.statusCode >= 500) {
    const log = req.log || logger;
    log.error({ err: error, requestId: req.id }, 'Request failed');
  }

  return sendError(res, normalized);
}

module.exports = errorHandler;
module.exports.normalizeError = normalizeError;
