const app = require('./app');
const { env } = require('./config/env');
const logger = require('./config/logger');
const { sequelize } = require('./config/database');

const server = app.listen(env.PORT, () => {
  logger.info({ port: env.PORT, environment: env.NODE_ENV, basePath: env.API_BASE_PATH }, 'ServiceHub API listening');
});

// Verify database connectivity at startup but keep the process alive so
// /health can report readiness and local setup can proceed before MySQL is ready.
sequelize
  .authenticate()
  .then(() => logger.info('Database connection established'))
  .catch((error) => {
    logger.warn({ err: error }, 'Database is not reachable at startup; /health will return 503 until it is available');
  });

let shuttingDown = false;

function shutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;
  logger.info({ signal }, 'Shutting down ServiceHub API');

  server.close(async () => {
    try {
      await sequelize.close();
    } catch (error) {
      logger.error({ err: error }, 'Error while closing database connection');
    }
    process.exit(0);
  });

  // Do not hang forever if a connection is stuck.
  setTimeout(() => process.exit(1), 10000).unref();
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
