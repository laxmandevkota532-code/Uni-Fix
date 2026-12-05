import pool from "./db.js";

export async function initializeDatabase() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is required. Set it in backend/.env.");
  }

  await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      role VARCHAR(20) NOT NULL DEFAULT 'student'
        CHECK (role IN ('admin', 'staff', 'student')),
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
}

