const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const migrate = async () => {
  try {
    console.log('Running Phase 4 migrations...');
    await pool.query(`
      -- Final migration check for dynamic pricing
      ALTER TABLE trips ADD COLUMN IF NOT EXISTS total_days INT DEFAULT 1;
      ALTER TABLE trips ADD COLUMN IF NOT EXISTS selected_hotel_price DECIMAL(12, 2) DEFAULT 0.00;
      ALTER TABLE trips ADD COLUMN IF NOT EXISTS selected_food_price DECIMAL(12, 2) DEFAULT 0.00;
    `);
    console.log('Phase 4 Migration successful!');
    process.exit(0);
  } catch (err) {
    console.error('Phase 4 Migration failed:', err);
    process.exit(1);
  }
};

migrate();
