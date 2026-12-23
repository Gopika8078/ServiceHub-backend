const { env } = require('./env');

const baseConfig = {
  username: env.DB_USER,
  password: env.DB_PASSWORD,
  database: env.DB_NAME,
  host: env.DB_HOST,
  port: env.DB_PORT,
  dialect: 'mysql',
  timezone: '+00:00',
  logging: false,
  define: {
    underscored: true,
    timestamps: true,
  },
  dialectOptions: env.DB_SSL
    ? {
        ssl: {
          require: true,
          rejectUnauthorized: true,
        },
      }
    : {},
};

module.exports = {
  development: baseConfig,
  test: baseConfig,
  production: baseConfig,
};
