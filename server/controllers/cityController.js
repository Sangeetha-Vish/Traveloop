const db = require('../config/db');

exports.searchCities = async (req, res) => {
  const { q } = req.query;
  if (!q) {
    return res.json([]);
  }
  try {
    const result = await db.query(
      'SELECT id, name, country, avg_cost_per_day FROM cities WHERE name ILIKE $1 LIMIT 10',
      [`%${q}%`]
    );
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

exports.getAllCities = async (req, res) => {
  try {
    const result = await db.query('SELECT id, name, country, avg_cost_per_day FROM cities LIMIT 4');
    res.json(result.rows);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};
