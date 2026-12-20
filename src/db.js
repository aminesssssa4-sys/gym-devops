const { Pool } = require('pg');
const config = require('./config');

const pool = new Pool({
  host: config.db.host,
  port: config.db.port,
  database: config.db.name,
  user: config.db.user,
  password: config.db.password,
});

async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS training_bookings (
      id SERIAL PRIMARY KEY,
      client TEXT NOT NULL,
      item TEXT NOT NULL,
      sessions INTEGER NOT NULL,
      plan TEXT NOT NULL,
      wait_hours INTEGER NOT NULL,
      created_at TIMESTAMP DEFAULT NOW()
    )
  `);
}
module.exports = { pool, initDb };
