const express = require('express');
const { insertWeatherData, getWeatherById } = require('../models/weatherModel');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// POST /api/weather
router.post('/', protect, async (req, res, next) => {
  try {
    const { rainfall, temperature, humidity } = req.body;
    if ([rainfall, temperature, humidity].some(v => v == null))
      return res.status(400).json({ success: false, message: 'rainfall, temperature and humidity are required.' });

    const weather = await insertWeatherData({ rainfall, temperature, humidity });
    res.status(201).json({ success: true, data: weather });
  } catch (err) { next(err); }
});

// GET /api/weather/:id
router.get('/:id', protect, async (req, res, next) => {
  try {
    const weather = await getWeatherById(req.params.id);
    if (!weather) return res.status(404).json({ success: false, message: 'Weather record not found.' });
    res.json({ success: true, data: weather });
  } catch (err) { next(err); }
});

module.exports = router;
