const request = require('supertest');
const { app } = require('../../src/app');
const { pool, initDb } = require('../../src/db');

beforeAll(async () => { await initDb(); });
afterAll(async () => { await pool.end(); });

test('GET /health', async () => {
  const res = await request(app).get('/health');
  expect(res.statusCode).toBe(200);
  expect(res.body.status).toBe('ok');
});

test('POST /api/training-bookings', async () => {
  const res = await request(app).post('/api/training-bookings').send({
    client: 'Иван', item: 'Йога', sessions: 10, plan: 'базовый'
  });
  expect(res.statusCode).toBe(201);
  expect(res.body.wait_hours).toBe(72);
});
