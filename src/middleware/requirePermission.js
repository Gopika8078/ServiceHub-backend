const { AppError, ForbiddenError } = require('../core/errors');

function createPermissionGuard(codes, mode) {
  if (!codes.length) {
    throw new Error('requirePermission needs at least one permission code');
  }

  return function checkPermission(req, _res, next) {
    const granted = req.tenant?.permissions;

    if (!granted) {
      return next(
        new AppError('Tenant context is missing; requireBusinessMembership must run first', {
          statusCode: 500,
          code: 'TENANT_CONTEXT_MISSING',
          isOperational: false,
        }),
      );
    }

    const permissionSet = granted instanceof Set ? granted : new Set(granted);
    const allowed = mode === 'any' ? codes.some((code) => permissionSet.has(code)) : codes.every((code) => permissionSet.has(code));

    if (!allowed) {
      return next(new ForbiddenError('You do not have permission to perform this action'));
    }

    return next();
  };
}

/**
 * Usage:
 *   requirePermission('services.manage')            -> requires the permission
 *   requirePermission.any('appointments.view_all', 'appointments.view_assigned')
 *   requirePermission.all('team.view', 'team.manage')
 */
function requirePermission(...codes) {
  return createPermissionGuard(codes, 'all');
}

requirePermission.any = (...codes) => createPermissionGuard(codes, 'any');
requirePermission.all = (...codes) => createPermissionGuard(codes, 'all');

module.exports = requirePermission;
