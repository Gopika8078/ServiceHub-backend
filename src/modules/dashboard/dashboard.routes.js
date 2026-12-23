const express = require('express');
const controller = require('./dashboard.controller');
const requireBusinessMembership = require('../../middleware/requireBusinessMembership');
const requirePermission = require('../../middleware/requirePermission');
const { PERMISSIONS } = require('../../core/constants');

// Mounted at /businesses/:businessId/dashboard; authenticate runs in the parent router.
const router = express.Router({ mergeParams: true });

router.use(requireBusinessMembership);
router.get('/summary', requirePermission(PERMISSIONS.REPORTS_VIEW), controller.getSummary);

module.exports = router;
