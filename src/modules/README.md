# API Modules

Each feature lives in its own folder under `src/modules/`. The API follows a layered
modular-monolith pattern:

```text
modules/<feature>/
  <feature>.routes.js       # paths, authentication, membership, permission, validation
  <feature>.controller.js   # HTTP request/response translation
  <feature>.service.js      # business rules, transactions, row-level authorization
  <feature>.validation.js   # Zod request schemas (added with feature implementation)
```

Shared rules:

- Business-owned data is always queried with the authorised `req.tenant.businessId`.
- Controllers never access Sequelize models directly; they call services.
- Multi-step writes use Sequelize transactions.
- Errors are passed to `next(error)` and formatted by the central `errorHandler`.
- Endpoint controllers currently return `501 Not Implemented`; they are wired so the
  documented API contract and middleware chain already exist.

## Module status

| Module | Routes mounted | Planned implementation phase |
|---|---|---|
| `auth` | `/api/v1/auth/*` | Phase 2 — Identity |
| `businesses` | `/api/v1/businesses/*`, `/team/*` | Phase 3 — Business setup |
| `staff` | `/api/v1/businesses/:businessId/staff/*` | Phase 4 — Catalogue/team |
| `services` | `/api/v1/businesses/:businessId/services/*`, public `/services` | Phase 4 — Catalogue/team |
| `availability` | Public `/availability` | Phase 5 — Booking engine |
| `appointments` | `/api/v1/businesses/:businessId/appointments/*`, public `/bookings` | Phase 5 — Booking engine |
| `dashboard` | `/api/v1/businesses/:businessId/dashboard/summary` | Phase 6 — Operations |
| `customers` | — | Phase 6 — Operations (customer history) |
| `users`, `roles`, `permissions` | — | Supporting modules for Phases 2–3 |
| `notifications` | — | Release 2 |
| `payments`, `invoices`, `subscriptions` | — | Release 3 |

`requireBusinessMembership` is intentionally a `501` placeholder until the membership
and RBAC tables exist in Phase 3. Until then, protected endpoints reject requests without
a valid access token (`401`) at `authenticate`, and require membership resolution afterwards.
