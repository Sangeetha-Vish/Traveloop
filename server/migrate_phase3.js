const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const migrate = async () => {
  try {
    console.log('Running Phase 3 migrations...');
    await pool.query(`
      -- Update trips table
      ALTER TABLE trips 
      ALTER COLUMN budget_limit TYPE DECIMAL(12, 2);

      -- Create activities table if it doesn't exist
      CREATE TABLE IF NOT EXISTS activities (
          id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
          trip_id UUID REFERENCES trips(id) ON DELETE CASCADE,
          day_number INTEGER NOT NULL,
          sightseeing BOOLEAN DEFAULT FALSE,
          surfing BOOLEAN DEFAULT FALSE,
          paragliding BOOLEAN DEFAULT FALSE,
          food_preference VARCHAR(20) DEFAULT 'Veg', 
          allergy_info TEXT,
          selected_hotel_tier VARCHAR(20), 
          cost_in_inr DECIMAL(12, 2)
      );
    `);
    console.log('Phase 3 Migration successful!');
    process.exit(0);
  } catch (err) {
    console.error('Phase 3 Migration failed:', err);
    process.exit(1);
  }
};

migrate();
