const express = require('express');
const controller = require('./businesses.controller');
const authenticate = require('../../middleware/authenticate');
const requireBusinessMembership = require('../../middleware/requireBusinessMembership');
const requirePermission = require('../../middleware/requirePermission');
const { PERMISSIONS } = require('../../core/constants');

const servicesRoutes = require('../services/services.routes');
const staffRoutes = require('../staff/staff.routes');
const appointmentsRoutes = require('../appointments/appointments.routes');
const dashboardRoutes = require('../dashboard/dashboard.routes');

const router = express.Router();

// Every route below requires a valid access token. Tenant scope is resolved
// from active membership, never from a client-supplied business_id.
router.use(authenticate);

// Workspace collection and onboarding
router
  .route('/')
  .get(controller.listBusinesses)
  .post(controller.createBusiness);

// Workspace profile and public booking-page settings
router.get(
  '/:businessId',
  requireBusinessMembership,
  requirePermission(PERMISSIONS.BUSINESS_VIEW),
  controller.getBusiness,
);
router.patch(
  '/:businessId',
  requireBusinessMembership,
  requirePermission(PERMISSIONS.BUSINESS_UPDATE),
  controller.updateBusiness,
);

// Team and invitations
router.get(
  '/:businessId/team',
  requireBusinessMembership,
  requirePermission(PERMISSIONS.TEAM_VIEW),
  controller.listTeam,
);
router.post(
  '/:businessId/team/invitations',
  requireBusinessMembership,
  requirePermission(PERMISSIONS.TEAM_MANAGE),
  controller.inviteTeamMember,
);

// Nested business resources (child routers use mergeParams: true)
router.use('/:businessId/services', servicesRoutes);
router.use('/:businessId/staff', staffRoutes);
router.use('/:businessId/appointments', appointmentsRoutes);
router.use('/:businessId/dashboard', dashboardRoutes);

module.exports = router;
