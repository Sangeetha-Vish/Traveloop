const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { check } = require('express-validator');
const { createTrip, getTripById, confirmTrip, updateTripBudget, getTrips } = require('../controllers/tripController');

// @route   GET api/trips
router.get('/', auth, getTrips);

// @route   POST api/trips
router.post('/', [
  auth,
  check('title', 'Title is required').not().isEmpty(),
  check('city_id', 'City is required').not().isEmpty(),
  check('start_date', 'Start date is required').not().isEmpty(),
  check('end_date', 'End date is required').not().isEmpty()
], createTrip);

// @route   GET api/trips/:id
router.get('/:id', auth, getTripById);

// @route   POST api/trips/:id/confirm
router.post('/:id/confirm', auth, confirmTrip);

// @route   PUT api/trips/:id/budget
router.put('/:id/budget', auth, updateTripBudget);

module.exports = router;
