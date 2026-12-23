const express = require('express');
const pkg = require('../../package.json');
const { sequelize } = require('../config/database');
const { sendSuccess, sendError } = require('../core/utils/apiResponse');

const router = express.Router();

// Readiness probe used by uptime monitors and deployment smoke tests.
router.get('/', async (req, res) => {
  try {
    await sequelize.authenticate();

    return sendSuccess(res, {
      message: 'ServiceHub API is healthy',
      data: {
        status: 'ok',
        database: 'up',
        version: pkg.version,
        uptimeSeconds: Math.floor(process.uptime()),
        timestamp: new Date().toISOString(),
      },
    });
  } catch (error) {
    if (req.log) {
      req.log.warn({ err: error, requestId: req.id }, 'Health check failed: database unavailable');
    }

    return sendError(res, {
      statusCode: 503,
      message: 'ServiceHub API is not ready: database unavailable',
      errors: [],
    });
  }
});

module.exports = router;
