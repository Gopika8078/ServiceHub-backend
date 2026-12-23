const { BadRequestError } = require('../core/errors');

function formatZodIssues(error, fallbackField = 'request') {
  return error.issues.map((issue) => ({
    field: issue.path.join('.') || fallbackField,
    message: issue.message,
  }));
}

/**
 * Validates params, query, and body with Zod schemas and exposes parsed values
 * on req.validated. Request data is never trusted without validation.
 *
 * Usage: router.post('/', validateRequest({ body: createSchema }), controller)
 */
function validateRequest(schemas = {}) {
  return function validationMiddleware(req, _res, next) {
    const errors = [];
    const validated = {
      params: req.params,
      query: req.query,
      body: req.body,
    };

    for (const source of ['params', 'query', 'body']) {
      const schema = schemas[source];
      if (!schema) continue;

      const result = schema.safeParse(req[source] ?? {});
      if (!result.success) {
        errors.push(...formatZodIssues(result.error, source));
      } else {
        validated[source] = result.data;
      }
    }

    if (errors.length > 0) {
      return next(new BadRequestError('Validation failed', errors));
    }

    req.validated = validated;
    return next();
  };
}

module.exports = validateRequest;
module.exports.formatZodIssues = formatZodIssues;
