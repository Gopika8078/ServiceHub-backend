const express = require('express');
const controller = require('./auth.controller');
const { authRateLimiter } = require('../../middleware/rateLimiters');

const router = express.Router();

// Phase 2 (Identity) will add validation, services, password hashing,
// refresh-token rotation, and session revocation behind these routes.
router.use(authRateLimiter);
router.post('/register', controller.register);
router.post('/login', controller.login);
router.post('/refresh', controller.refresh);
router.post('/logout', controller.logout);
router.post('/forgot-password', controller.forgotPassword);
router.post('/reset-password', controller.resetPassword);

module.exports = router;
