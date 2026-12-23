const express = require('express');
const controller = require('./services.controller');
const requireBusinessMembership = require('../../middleware/requireBusinessMembership');
const requirePermission = require('../../middleware/requirePermission');
const { PERMISSIONS } = require('../../core/constants');

// Mounted at /businesses/:businessId/services; authenticate runs in the parent router.
const router = express.Router({ mergeParams: true });

router.use(requireBusinessMembership);

router.get('/', requirePermission(PERMISSIONS.SERVICES_VIEW), controller.listServices);
router.post('/', requirePermission(PERMISSIONS.SERVICES_MANAGE), controller.createService);
router.patch('/:serviceId', requirePermission(PERMISSIONS.SERVICES_MANAGE), controller.updateService);

module.exports = router;
