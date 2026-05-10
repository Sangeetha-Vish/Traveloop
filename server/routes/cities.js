const express = require('express');
const { searchCities, getAllCities } = require('../controllers/cityController');
const router = express.Router();

// @route   GET api/cities
router.get('/', getAllCities);

// @route   GET api/cities/search
router.get('/search', searchCities);

module.exports = router;
