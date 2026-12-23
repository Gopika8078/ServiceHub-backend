const jwt = require('jsonwebtoken');
const { env } = require('../config/env');
const { UnauthorizedError } = require('../core/errors');

/**
 * Verifies the Bearer access token and attaches req.user.
 * Business membership and permissions are resolved separately by
 * requireBusinessMembership and requirePermission.
 */
function authenticate(req, _res, next) {
  const header = req.get('authorization');

  if (!header || !header.startsWith('Bearer ')) {
    return next(new UnauthorizedError('Missing or invalid Authorization header'));
  }

  const token = header.slice('Bearer '.length).trim();

  if (!token) {
    return next(new UnauthorizedError('Missing access token'));
  }

  try {
    const payload = jwt.verify(token, env.JWT_ACCESS_SECRET, { algorithms: ['HS256'] });

    if (!payload || typeof payload !== 'object' || !payload.sub) {
      return next(new UnauthorizedError('Invalid access token'));
    }

    const numericId = Number(payload.sub);
    req.user = {
      id: Number.isInteger(numericId) && numericId > 0 ? numericId : payload.sub,
      tokenId: payload.jti,
      tokenPayload: payload,
    };

    return next();
  } catch (error) {
    const message = error.name === 'TokenExpiredError' ? 'Access token has expired' : 'Invalid access token';
    return next(new UnauthorizedError(message));
  }
}

module.exports = authenticate;
