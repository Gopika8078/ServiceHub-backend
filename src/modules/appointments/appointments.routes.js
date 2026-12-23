const express = require('express');
const controller = require('./appointments.controller');
const requireBusinessMembership = require('../../middleware/requireBusinessMembership');
const requirePermission = require('../../middleware/requirePermission');
const { PERMISSIONS } = require('../../core/constants');

// Mounted at /businesses/:businessId/appointments; authenticate runs in the parent router.
const router = express.Router({ mergeParams: true });

router.use(requireBusinessMembership);

router.get(
  '/',
  requirePermission.any(PERMISSIONS.APPOINTMENTS_VIEW_ALL, PERMISSIONS.APPOINTMENTS_VIEW_ASSIGNED),
  controller.listAppointments,
);
router.patch('/:appointmentId/status', requirePermission(PERMISSIONS.APPOINTMENTS_UPDATE), controller.updateStatus);
router.post('/:appointmentId/reschedule', requirePermission(PERMISSIONS.APPOINTMENTS_UPDATE), controller.rescheduleAppointment);

module.exports = router;
