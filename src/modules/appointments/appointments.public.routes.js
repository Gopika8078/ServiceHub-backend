const express = require('express');
const controller = require('./appointments.controller');

// Mounted at /public; the parent router applies publicRateLimiter.
const router = express.Router();

router.post('/:businessSlug/bookings', controller.createPublicBooking);

module.exports = router;
