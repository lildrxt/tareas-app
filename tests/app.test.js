const request = require('supertest');
const app = require('../src/index');

describe('Healthcheck API', () => {
  it('debe responder 200 OK', async () => {
    const res = await request(app).get('/health');
    expect(res.statusCode).toEqual(200);
    expect(res.body.status).toBe('OK');
  });
});
