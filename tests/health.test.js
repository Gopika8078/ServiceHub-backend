const request = require('supertest');
const app = require('../src/app');
const { sequelize } = require('../src/config/database');

describe('GET /health', () => {
  it('returns 200 when the API and database are ready', async () => {
    jest.spyOn(sequelize, 'authenticate').mockResolvedValueOnce();

    const response = await request(app).get('/health');

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.data.status).toBe('ok');
    expect(response.body.data.database).toBe('up');
    expect(response.body.data.version).toBeTruthy();
    expect(response.headers['x-request-id']).toBeTruthy();
  });

  it('returns 503 when the database is unavailable', async () => {
    jest.spyOn(sequelize, 'authenticate').mockRejectedValueOnce(new Error('connection refused'));

    const response = await request(app).get('/health');

    expect(response.status).toBe(503);
    expect(response.body).toEqual({
      success: false,
      message: 'ServiceHub API is not ready: database unavailable',
      errors: [],
    });
  });

  it('propagates a valid incoming request id', async () => {
    jest.spyOn(sequelize, 'authenticate').mockResolvedValueOnce();

    const response = await request(app).get('/health').set('X-Request-Id', 'test-request-123');

    expect(response.status).toBe(200);
    expect(response.headers['x-request-id']).toBe('test-request-123');
  });
});
