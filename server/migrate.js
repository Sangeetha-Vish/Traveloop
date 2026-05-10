const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const migrate = async () => {
  try {
    console.log('Running migrations...');
    await pool.query(`
      DROP TABLE IF EXISTS trips CASCADE;
      DROP TABLE IF EXISTS users CASCADE;
      DROP TABLE IF EXISTS cities CASCADE;

      CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

      CREATE TABLE users (
          id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
          first_name VARCHAR(100) NOT NULL,
          last_name VARCHAR(100) NOT NULL,
          email VARCHAR(255) UNIQUE NOT NULL,
          phone_number VARCHAR(50),
          city VARCHAR(100),
          additional_info TEXT,
          password_hash TEXT NOT NULL,
          created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );

      CREATE TABLE cities (
          id SERIAL PRIMARY KEY,
          name VARCHAR(100) NOT NULL,
          country VARCHAR(100) NOT NULL,
          avg_cost_per_day DECIMAL(10, 2)
      );

      INSERT INTO cities (name, country, avg_cost_per_day) VALUES 
      ('Paris', 'France', 150.00),
      ('Tokyo', 'Japan', 120.00),
      ('New York', 'USA', 200.00);

      CREATE TABLE trips (
          id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
          user_id UUID REFERENCES users(id) ON DELETE CASCADE,
          city_id INTEGER REFERENCES cities(id) ON DELETE SET NULL,
          title VARCHAR(255) NOT NULL,
          description TEXT,
          start_date DATE NOT NULL,
          end_date DATE NOT NULL,
          budget_limit DECIMAL(10, 2) DEFAULT 0.00,
          status VARCHAR(20) DEFAULT 'planned'
      );
    `);
    console.log('Migration successful!');
    process.exit(0);
  } catch (err) {
    console.error('Migration failed:', err);
    process.exit(1);
  }
};

migrate();
