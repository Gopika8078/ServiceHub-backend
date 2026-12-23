const { NotFoundError } = require('../core/errors');

function notFound(_req, _res, next) {
  return next(new NotFoundError('Route not found'));
}

module.exports = notFound;
