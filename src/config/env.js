const path = require('node:path');
const dotenv = require('dotenv');
const { z } = require('zod');

const ENV_FILE = path.resolve(__dirname, '../../.env');
dotenv.config({ path: ENV_FILE, quiet: true });

const DEV_JWT_SECRET = 'dev-only-change-me-servicehub-jwt-secret-32-chars';

function parseBoolean(value, fallback = false) {
  if (value === undefined || value === '') return fallback;
  return ['true', '1', 'yes', 'on'].includes(String(value).toLowerCase());
}

const envSchema = z
  .object({
    NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
    PORT: z.coerce.number().int().positive().max(65535).default(3000),
    API_BASE_PATH: z
      .string()
      .regex(/^\/[a-z0-9/_-]*$/i, 'API_BASE_PATH must start with / and contain only URL-safe characters')
      .default('/api/v1'),
    APP_BASE_URL: z.string().url().default('http://localhost:4200'),
    CORS_ORIGINS: z.string().min(1).default('http://localhost:4200'),
    TRUST_PROXY_HOPS: z.coerce.number().int().min(0).max(10).default(0),

    DB_HOST: z.string().min(1).default('127.0.0.1'),
    DB_PORT: z.coerce.number().int().positive().max(65535).default(3306),
    DB_NAME: z.string().min(1).default('servicehub_dev'),
    DB_USER: z.string().min(1).default('servicehub_app'),
    DB_PASSWORD: z.string().default('change-me'),
    DB_SSL: z.string().optional().transform((value) => parseBoolean(value, false)),
    DB_ALLOW_PUBLIC_KEY_RETRIEVAL: z
      .string()
      .optional()
      .transform((value) => (value === undefined || value === '' ? undefined : parseBoolean(value, false))),
    DB_LOG_SQL: z.string().optional().transform((value) => parseBoolean(value, false)),
    DB_POOL_MAX: z.coerce.number().int().positive().max(100).default(10),

    JWT_ACCESS_SECRET: z.string().min(32).default(DEV_JWT_SECRET),
    ACCESS_TOKEN_TTL: z.string().min(2).default('15m'),
    REFRESH_TOKEN_TTL: z.string().min(2).default('7d'),
    PASSWORD_RESET_TOKEN_TTL: z.string().min(2).default('30m'),
    COOKIE_SECURE: z.string().optional().transform((value) => parseBoolean(value, false)),
    COOKIE_SAME_SITE: z.enum(['lax', 'strict', 'none']).default('lax'),

    RATE_LIMIT_WINDOW_MS: z.coerce.number().int().positive().default(15 * 60 * 1000),
    RATE_LIMIT_MAX: z.coerce.number().int().positive().default(300),
    AUTH_RATE_LIMIT_MAX: z.coerce.number().int().positive().default(20),
    PUBLIC_RATE_LIMIT_MAX: z.coerce.number().int().positive().default(120),

    LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']).default('info'),

    EMAIL_PROVIDER: z.string().optional().default(''),
    EMAIL_FROM: z.string().optional().default(''),
    EMAIL_API_KEY: z.string().optional().default(''),
    PAYMENT_PROVIDER: z.string().optional().default(''),
    PAYMENT_SECRET_KEY: z.string().optional().default(''),
    PAYMENT_WEBHOOK_SECRET: z.string().optional().default(''),
  })
  .superRefine((data, ctx) => {
    if (data.NODE_ENV === 'production' && data.JWT_ACCESS_SECRET === DEV_JWT_SECRET) {
      ctx.addIssue({
        code: 'custom',
        path: ['JWT_ACCESS_SECRET'],
        message: 'JWT_ACCESS_SECRET must be replaced with a strong random secret in production',
      });
    }

    if (data.NODE_ENV === 'production' && !data.COOKIE_SECURE) {
      ctx.addIssue({
        code: 'custom',
        path: ['COOKIE_SECURE'],
        message: 'COOKIE_SECURE must be true in production',
      });
    }

    if (data.CORS_ORIGINS.split(',').some((origin) => origin.trim() === '*')) {
      ctx.addIssue({
        code: 'custom',
        path: ['CORS_ORIGINS'],
        message: 'Wildcard CORS origins are not allowed; configure explicit frontend origins',
      });
    }
  });

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  const details = parsed.error.issues
    .map((issue) => `${issue.path.join('.') || 'env'}: ${issue.message}`)
    .join('; ');
  throw new Error(`Invalid environment configuration (${details})`);
}

const env = parsed.data;
const corsOrigins = env.CORS_ORIGINS.split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

module.exports = {
  env,
  corsOrigins,
  isProduction: env.NODE_ENV === 'production',
  isTest: env.NODE_ENV === 'test',
};
