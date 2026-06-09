const request = require('supertest');
const app = require('../../src/app');

describe('POST /api/v1/auth/register', () => {
  it('returns 400 for weak password', async () => {
    const res = await request(app).post('/api/v1/auth/register').send({
      name: 'Test', email: 'test@test.com', password: 'weak',
    });
    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });
});
