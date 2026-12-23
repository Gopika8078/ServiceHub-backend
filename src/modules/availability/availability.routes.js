const express = require('express');
const controller = require('./availability.controller');

// Mounted at /public; the parent router applies publicRateLimiter.
const router = express.Router();

router.get('/:businessSlug/availability', controller.getAvailability);

module.exports = router;
