const express = require('express');
const { pool } = require('./db');
const { calculateWaitHours } = require('./business');
const { register, httpRequestsTotal, httpRequestDuration, bookingsCreated } = require('./metrics');

const app = express();
app.use(express.json());

app.use((req, res, next) => {
  const end = httpRequestDuration.startTimer({ method: req.method, route: req.path });
  res.on('finish', () => {
    httpRequestsTotal.inc({ method: req.method, route: req.path, status: res.statusCode });
    end();
  });
  next();
});

app.get('/', (req, res) => res.send('АтлетФит — персональные тренировки'));

app.get('/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', db: 'connected' });
  } catch (e) {
    res.status(500).json({ status: 'error' });
  }
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

app.post('/api/training-bookings', async (req, res) => {
  try {
    const { client, item, sessions, plan } = req.body;
    if (!client || !item || !sessions || !plan) {
      return res.status(400).json({ error: 'client, item, sessions, plan required' });
    }
    const wait_hours = calculateWaitHours(plan);
    const result = await pool.query(
      'INSERT INTO training_bookings(client, item, sessions, plan, wait_hours) VALUES($1,$2,$3,$4,$5) RETURNING *',
      [client, item, sessions, plan, wait_hours]
    );
    bookingsCreated.inc();
    res.status(201).json(result.rows[0]);
  } catch (e) {
    console.error(JSON.stringify({ level: 'error', msg: e.message }));
    res.status(500).json({ error: e.message });
  }
});

app.get('/api/training-bookings', async (req, res) => {
  const result = await pool.query('SELECT * FROM training_bookings ORDER BY id');
  res.json(result.rows);
});

module.exports = { app };
