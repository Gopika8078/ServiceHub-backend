# ServiceHub API

Node.js + Express + Sequelize + MySQL API for ServiceHub. The full product and architecture
specification is in the repository's root [`README.md`](../README.md).

## Current state

This is the Phase 1 API scaffold:

- Express app with security headers, CORS allowlist, JSON limits, request IDs, structured logs,
  rate limiters, `/health`, standard response envelopes, Zod validation middleware, and a
  centralised error handler.
- All documented `/api/v1` routes are mounted with the intended authentication, membership, and
  permission middleware chain.
- Feature controllers currently return `501 Not Implemented`. `authenticate`, `validateRequest`,
  permissions, and health checking are functional; business membership resolution is the Phase 3
  placeholder.
- Sequelize is configured with MySQL, UTC storage, CLI configuration, and model/migration/seeder
  folders ready for feature work.

## Run locally

```bash
npm install
cp .env.example .env   # then set local MySQL credentials
npm run dev            # http://localhost:3000, health at /health
```

No database connection is required just to start the API: `/health` returns `503` until MySQL is
reachable.

## Quality checks

```bash
npm run lint
npm test
npm run test:coverage
```

## Database scripts

```bash
npm run db:create
npm run db:migrate
npm run db:migrate:undo
npm run db:seed
```

Migrations and seeders are added with each feature phase.

## Structure

```text
src/
  config/       environment validation, Sequelize connection, logger, CLI config
  core/         errors, response helpers, pagination, constants, permission codes
  middleware/   authenticate, requireBusinessMembership, requirePermission,
                validateRequest, rateLimiters, requestId, notFound, errorHandler
  modules/      feature modules (routes + controllers; services/validation added per phase)
  database/     models loader, migrations, seeders
  routes/       API index, health check, public router composition
  jobs/         background job entry point (Release 2-3)
  app.js        Express application
  server.js     HTTP listener, DB startup check, graceful shutdown
tests/          Jest + Supertest tests
```

## API skeleton

Base path: `/api/v1`. Health check: `GET /health`.

See [`src/modules/README.md`](src/modules/README.md) for module status and ownership.
# ServiceHub-backend
