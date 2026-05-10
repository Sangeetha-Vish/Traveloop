const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const migrate = async () => {
  try {
    console.log('Running Phase 5 migrations...');
    await pool.query(`
      -- Group budgeting columns
      ALTER TABLE trips ADD COLUMN IF NOT EXISTS total_people INT DEFAULT 1;
      ALTER TABLE trips ADD COLUMN IF NOT EXISTS final_budget DECIMAL(12, 2);
    `);
    console.log('Phase 5 Migration successful!');
    process.exit(0);
  } catch (err) {
    console.error('Phase 5 Migration failed:', err);
    process.exit(1);
  }
};

migrate();
