const { Sequelize } = require('sequelize');
const { env } = require('./env');
const logger = require('./logger');

// MySQL 8's caching_sha2_password needs the server's RSA public key to complete
// authentication over a non-TLS connection. Allow fetching that key by default only
// outside production (local development); production must use DB_SSL or opt in explicitly.
const allowPublicKeyRetrieval = env.DB_ALLOW_PUBLIC_KEY_RETRIEVAL ?? env.NODE_ENV !== 'production';

const dialectOptions = env.DB_SSL
  ? {
      ssl: {
        require: true,
        rejectUnauthorized: true,
      },
    }
  : allowPublicKeyRetrieval
    ? { allowPublicKeyRetrieval: true }
    : {};

const sequelize = new Sequelize(env.DB_NAME, env.DB_USER, env.DB_PASSWORD, {
  host: env.DB_HOST,
  port: env.DB_PORT,
  dialect: 'mysql',
  logging: env.NODE_ENV === 'development' && env.DB_LOG_SQL ? (message) => logger.debug(message) : false,
  timezone: '+00:00',
  define: {
    underscored: true,
    timestamps: true,
  },
  pool: {
    max: env.DB_POOL_MAX,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
  dialectOptions,
});

module.exports = { sequelize, Sequelize };
