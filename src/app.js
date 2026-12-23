const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const pinoHttp = require('pino-http');

const { env, corsOrigins } = require('./config/env');
const logger = require('./config/logger');
const requestId = require('./middleware/requestId');
const { apiRateLimiter } = require('./middleware/rateLimiters');
const apiRoutes = require('./routes');
const healthRoutes = require('./routes/health.routes');
const notFound = require('./middleware/notFound');
const errorHandler = require('./middleware/errorHandler');

const app = express();

app.disable('x-powered-by');

if (env.TRUST_PROXY_HOPS > 0) {
  app.set('trust proxy', env.TRUST_PROXY_HOPS);
}

// Request tracing and structured logging
app.use(requestId);
app.use(
  pinoHttp({
    logger,
    genReqId: (req) => req.id,
    customLogLevel: (_req, res, error) => {
      if (error || res.statusCode >= 500) return 'error';
      if (res.statusCode >= 400) return 'warn';
      return 'info';
    },
  }),
);

// Transport and browser hardening
app.use(helmet());
app.use(
  cors({
    origin: corsOrigins,
    credentials: true,
  }),
);

// Body and cookie parsing with conservative limits
app.use(express.json({ limit: '100kb' }));
app.use(express.urlencoded({ extended: false, limit: '100kb' }));
app.use(cookieParser());

// Health check (outside the versioned API and rate limiter)
app.use('/health', healthRoutes);

// Versioned API
app.use(env.API_BASE_PATH, apiRateLimiter, apiRoutes);

// 404 and centralised error handling
app.use(notFound);
app.use(errorHandler);

module.exports = app;
