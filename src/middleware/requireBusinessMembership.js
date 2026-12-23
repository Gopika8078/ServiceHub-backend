const { NotImplementedError } = require('../core/errors');

/**
 * Resolves the active business membership for req.user on routes containing
 * :businessId and attaches req.tenant.
 *
 * Planned implementation (Phase 3 - business setup):
 *   1. Read req.params.businessId and req.user.id; never trust body.business_id.
 *   2. Load an active business_users membership joined to an active business.
 *   3. Load permission codes through roles -> role_permissions -> permissions.
 *   4. Attach req.tenant = { businessId, membershipId, roleId, permissions }.
 *   5. Return 403 for missing/inactive membership and 404 when hiding existence.
 */
function requireBusinessMembership(_req, _res, next) {
  return next(new NotImplementedError('Business membership resolution is not implemented yet'));
}

module.exports = requireBusinessMembership;
