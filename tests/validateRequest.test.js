const express = require('express');
const request = require('supertest');
const { z } = require('zod');
const validateRequest = require('../src/middleware/validateRequest');
const errorHandler = require('../src/middleware/errorHandler');

function createTestApp() {
  const app = express();
  app.use(express.json());
  app.post(
    '/services',
    validateRequest({
      body: z.object({
        name: z.string().min(2),
        duration_minutes: z.coerce.number().int().positive(),
      }),
    }),
    (req, res) => {
      res.status(201).json({ success: true, message: 'ok', data: req.validated.body });
    },
  );
  app.use(errorHandler);
  return app;
}

describe('validateRequest middleware', () => {
  const app = createTestApp();

  it('replaces request data with parsed values in req.validated', async () => {
    const response = await request(app)
      .post('/services')
      .send({ name: 'Haircut', duration_minutes: '45', ignored: 'value' });

    expect(response.status).toBe(201);
    expect(response.body.data).toEqual({ name: 'Haircut', duration_minutes: 45 });
  });

  it('returns the standard 400 error envelope with field errors', async () => {
    const response = await request(app).post('/services').send({ name: 'H', duration_minutes: 0 });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe('Validation failed');
    expect(response.body.errors).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ field: 'name' }),
        expect.objectContaining({ field: 'duration_minutes' }),
      ]),
    );
  });
});
