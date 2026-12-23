const { NotImplementedError } = require('../errors');

/**
 * Creates a controller action for an endpoint that is part of the documented
 * API contract but whose feature implementation belongs to a later roadmap phase.
 */
function notImplemented(feature) {
  return function notImplementedAction(_req, _res, next) {
    return next(new NotImplementedError(`${feature} is not implemented yet`));
  };
}

module.exports = notImplemented;
