const jwt = require('jsonwebtoken');
const request = require('supertest');
const app = require('../src/app');
const { env } = require('../src/config/env');

function accessToken() {
  return jwt.sign({ sub: 1, jti: 'test-session' }, env.JWT_ACCESS_SECRET, {
    algorithm: 'HS256',
    expiresIn: '5m',
  });
}

describe('API skeleton routing', () => {
  it('serves API metadata at the versioned base path', async () => {
    const response = await request(app).get('/api/v1');

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.name).toBe('ServiceHub API');
  });

  it('returns the standard 404 envelope for unknown routes', async () => {
    const response = await request(app).get('/api/v1/does-not-exist');

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      success: false,
      message: 'Route not found',
      errors: [],
    });
  });

  it('rejects protected business routes without a bearer token', async () => {
    const response = await request(app).get('/api/v1/businesses');

    expect(response.status).toBe(401);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toMatch(/Authorization header/i);
  });

  it('rejects protected business routes with an invalid token', async () => {
    const response = await request(app).get('/api/v1/businesses').set('Authorization', 'Bearer not-a-token');

    expect(response.status).toBe(401);
    expect(response.body.message).toBe('Invalid access token');
  });

  it('accepts a signed token and reaches authenticated workspace handlers', async () => {
    const response = await request(app).get('/api/v1/businesses').set('Authorization', `Bearer ${accessToken()}`);

    // The collection route only needs authentication; its Phase 3 handler is a placeholder.
    expect(response.status).toBe(501);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toBe('List businesses is not implemented yet');
  });

  it('runs tenant-scoped routes into the membership middleware placeholder', async () => {
    const response = await request(app).get('/api/v1/businesses/10').set('Authorization', `Bearer ${accessToken()}`);

    // Until Phase 3 implements membership lookup, tenant-scoped routes stop here.
    expect(response.status).toBe(501);
    expect(response.body.success).toBe(false);
    expect(response.body.message).toMatch(/membership resolution/i);
  });

  it('returns 400 for malformed JSON', async () => {
    const response = await request(app)
      .post('/api/v1/auth/login')
      .set('Content-Type', 'application/json')
      .send('{"email":');

    expect(response.status).toBe(400);
    expect(response.body.message).toBe('Malformed JSON body');
    expect(response.body.errors).toEqual([]);
  });

  it('mounts public booking routes without authentication', async () => {
    const response = await request(app).get('/api/v1/public/demo-salon/services');

    // Public routes are intentionally placeholder handlers until Phase 4-5.
    expect(response.status).toBe(501);
    expect(response.body.message).toMatch(/not implemented/i);
  });
});
