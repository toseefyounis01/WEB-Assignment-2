const request = require('supertest');
const bcrypt = require('bcryptjs');
const fs = require('fs');
const path = require('path');
const app = require('../app');
const pool = require('../db');
const email = `test-${require('crypto').randomUUID()}@example.com`;
beforeAll(async () => {
  await pool.query(fs.readFileSync(path.join(__dirname, '../schema.sql'), 'utf8'));
});
afterAll(async () => {
  try { await pool.query('DELETE FROM users WHERE email = $1', [email]); }
  finally { await pool.end(); }
});
test('POST /users creates and stores a user in PostgreSQL', async () => {
  const user = { name: 'Test User', email, password: 'Test1234' };
  const response = await request(app).post('/users').send(user);
  expect(response.statusCode).toBe(201);
  expect(response.body.email).toBe(email);
  const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
  expect(result.rows).toHaveLength(1);
  expect(result.rows[0].id).toBe(response.body.id);
  expect(result.rows[0].name).toBe(user.name);
  expect(await bcrypt.compare(user.password, result.rows[0].password)).toBe(true);
});
