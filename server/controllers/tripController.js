const db = require('../config/db');
const { validationResult } = require('express-validator');

exports.createTrip = async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { title, description, start_date, end_date, city_id, budget_limit, total_people } = req.body;

  try {
    const newTrip = await db.query(
      'INSERT INTO trips (user_id, city_id, title, description, start_date, end_date, budget_limit, total_people) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
      [req.user.id, city_id, title, description, start_date, end_date, budget_limit || 0.00, total_people || 1]
    );

    res.json(newTrip.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.getTripById = async (req, res) => {
  try {
    const tripResult = await db.query(
      'SELECT t.*, c.name as city_name, c.country FROM trips t JOIN cities c ON t.city_id = c.id WHERE t.id = $1 AND t.user_id = $2',
      [req.params.id, req.user.id]
    );

    if (tripResult.rows.length === 0) {
      return res.status(404).json({ msg: 'Trip not found' });
    }

    const activitiesResult = await db.query(
      'SELECT * FROM activities WHERE trip_id = $1 ORDER BY day_number ASC',
      [req.params.id]
    );

    res.json({
      ...tripResult.rows[0],
      activities: activitiesResult.rows
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.confirmTrip = async (req, res) => {
  const { budget_limit, total_days, selected_hotel_price, selected_food_price, activities } = req.body;

  try {
    // Start transaction
    await db.query('BEGIN');

    // Update trip status and budget
    await db.query(
      "UPDATE trips SET budget_limit = $1, total_days = $2, selected_hotel_price = $3, selected_food_price = $4, status = 'upcoming' WHERE id = $5 AND user_id = $6",
      [budget_limit, total_days, selected_hotel_price, selected_food_price, req.params.id, req.user.id]
    );

    // Clear existing activities for this trip if any
    await db.query('DELETE FROM activities WHERE trip_id = $1', [req.params.id]);

    // Insert day-wise activities
    for (const activity of activities) {
      await db.query(
        'INSERT INTO activities (trip_id, day_number, sightseeing, surfing, paragliding, food_preference, allergy_info, selected_hotel_tier, cost_in_inr) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)',
        [
          req.params.id,
          activity.day_number,
          activity.sightseeing,
          activity.surfing,
          activity.paragliding,
          activity.food_preference,
          activity.allergy_info,
          activity.selected_hotel_tier,
          activity.cost_in_inr
        ]
      );
    }

    await db.query('COMMIT');
    res.json({ msg: 'Trip confirmed successfully' });
  } catch (err) {
    await db.query('ROLLBACK');
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.updateTripBudget = async (req, res) => {
  const { total_people, final_price } = req.body;
  try {
    const result = await db.query(
      'UPDATE trips SET total_people = $1, final_price = $2 WHERE id = $3 AND user_id = $4 RETURNING *',
      [total_people, final_price, req.params.id, req.user.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ msg: 'Trip not found' });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.getTrips = async (req, res) => {
  try {
    const result = await db.query(
      'SELECT t.*, c.name as city_name, c.country FROM trips t JOIN cities c ON t.city_id = c.id WHERE t.user_id = $1 ORDER BY t.created_at DESC',
      [req.user.id]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};
