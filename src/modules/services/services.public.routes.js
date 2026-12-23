const express = require('express');
const controller = require('./services.controller');

// Mounted at /public; the parent router applies publicRateLimiter.
const router = express.Router();

router.get('/:businessSlug/services', controller.listPublicServices);

module.exports = router;
