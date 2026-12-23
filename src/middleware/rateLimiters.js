const { rateLimit } = require('express-rate-limit');
const { env, isTest } = require('../config/env');
const { sendError } = require('../core/utils/apiResponse');

function createLimiter({ windowMs, limit, message }) {
  return rateLimit({
    windowMs,
    limit,
    standardHeaders: 'draft-6',
    legacyHeaders: false,
    skip: () => isTest,
    handler: (_req, res, _next, options) => {
      res.setHeader('Retry-After', Math.ceil(options.windowMs / 1000));
      return sendError(res, { statusCode: 429, message, errors: [] });
    },
  });
}

const windowMs = env.RATE_LIMIT_WINDOW_MS;

const apiRateLimiter = createLimiter({
  windowMs,
  limit: env.RATE_LIMIT_MAX,
  message: 'Too many requests. Please try again later.',
});

const authRateLimiter = createLimiter({
  windowMs,
  limit: env.AUTH_RATE_LIMIT_MAX,
  message: 'Too many authentication attempts. Please try again later.',
});

const publicRateLimiter = createLimiter({
  windowMs,
  limit: env.PUBLIC_RATE_LIMIT_MAX,
  message: 'Too many public booking requests. Please try again later.',
});

module.exports = { apiRateLimiter, authRateLimiter, publicRateLimiter };
