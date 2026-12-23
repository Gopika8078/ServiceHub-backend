/**
 * Background jobs entry point (Release 2-3).
 * Planned: notification delivery, appointment reminders, and payment webhook processing.
 * Jobs must be idempotent, carry business_id, and run outside the HTTP request cycle.
 */
module.exports = {};
