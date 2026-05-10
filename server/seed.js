const { Pool } = require('pg');
require('dotenv').config();
console.log(process.env.DATABASE_URL);
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const seed = async () => {
  try {
    console.log('Running seed...');
    await pool.query(`
      DELETE FROM cities;
      ALTER SEQUENCE cities_id_seq RESTART WITH 1;
      INSERT INTO cities (name, country, avg_cost_per_day) VALUES 
      ('Paris', 'France', 150),
      ('Kyoto', 'Japan', 110),
      ('Bali', 'Indonesia', 65),
      ('Rome', 'Italy', 130);
    `);
    console.log('Seed successful!');
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err);
    process.exit(1);
  }
};

seed();
