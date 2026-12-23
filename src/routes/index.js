const express = require('express');
const pkg = require('../../package.json');
const { sendSuccess } = require('../core/utils/apiResponse');
const { publicRateLimiter } = require('../middleware/rateLimiters');

const authRoutes = require('../modules/auth/auth.routes');
const businessRoutes = require('../modules/businesses/businesses.routes');
const servicesPublicRoutes = require('../modules/services/services.public.routes');
const availabilityRoutes = require('../modules/availability/availability.routes');
const appointmentsPublicRoutes = require('../modules/appointments/appointments.public.routes');

const router = express.Router();

// API index
router.get('/', (_req, res) => {
  return sendSuccess(res, {
    message: 'ServiceHub API',
    data: {
      name: 'ServiceHub API',
      version: pkg.version,
      basePath: '/api/v1',
    },
  });
});

// Identity
router.use('/auth', authRoutes);

// Private business workspace and nested resources
router.use('/businesses', businessRoutes);

// Public booking surface: slug-scoped and rate-limited
const publicRouter = express.Router();
publicRouter.use(publicRateLimiter);
publicRouter.use(servicesPublicRoutes);
publicRouter.use(availabilityRoutes);
publicRouter.use(appointmentsPublicRoutes);
router.use('/public', publicRouter);

module.exports = router;
