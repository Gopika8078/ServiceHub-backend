const express = require('express');
const controller = require('./staff.controller');
const requireBusinessMembership = require('../../middleware/requireBusinessMembership');
const requirePermission = require('../../middleware/requirePermission');
const { PERMISSIONS } = require('../../core/constants');

// Mounted at /businesses/:businessId/staff; authenticate runs in the parent router.
const router = express.Router({ mergeParams: true });

router.use(requireBusinessMembership);

router.get('/', requirePermission(PERMISSIONS.STAFF_VIEW), controller.listStaff);
router.post('/', requirePermission(PERMISSIONS.STAFF_MANAGE), controller.createStaff);
router.put('/:staffId/availability', requirePermission(PERMISSIONS.STAFF_MANAGE), controller.updateAvailability);

module.exports = router;
