const express = require('express');
const axios   = require('axios');
const { insertPrediction, getPredictionsByUser, getPredictionById } = require('../models/predictionModel');
const { insertSoilData }    = require('../models/soilModel');
const { insertWeatherData } = require('../models/weatherModel');
const { insertHistory }     = require('../models/historyModel');
const { protect }           = require('../middleware/authMiddleware');

const router = express.Router();

/**
 * POST /api/predictions
 * Body: { crop_id, area, nitrogen, phosphorus, potassium, ph, moisture,
 *         rainfall, temperature, humidity }
 * Saves soil + weather, calls ML model, saves prediction + history.
 */
router.post('/', protect, async (req, res, next) => {
  try {
    const {
      crop_id, area,
      nitrogen, phosphorus, potassium, ph, moisture,
      rainfall, temperature, humidity
    } = req.body;

    // 1. Save soil & weather
    const soil    = await insertSoilData({ nitrogen, phosphorus, potassium, ph, moisture });
    const weather = await insertWeatherData({ rainfall, temperature, humidity });

    // 2. Call ML model
    let predicted_yield  = null;
    let recommendation   = 'ML model unavailable — check ML_MODEL_URL.';
    try {
      const mlRes = await axios.post(process.env.ML_MODEL_URL, {
        crop_id, nitrogen, phosphorus, potassium, ph,
        moisture, rainfall, temperature, humidity, area
      }, { timeout: 10000 });
      predicted_yield = mlRes.data.predicted_yield ?? null;
      recommendation  = mlRes.data.recommendation  ?? recommendation;
    } catch (_) {
      // ML service offline — continue with nulls
    }

    // 3. Save prediction
    const prediction = await insertPrediction({
      user_id: req.user.id,
      crop_id,
      soil_id:    soil.id,
      weather_id: weather.id,
      area,
      predicted_yield,
      recommendation
    });

    // 4. Add to history
    await insertHistory({ user_id: req.user.id, prediction_id: prediction.id });

    res.status(201).json({ success: true, data: prediction });
  } catch (err) { next(err); }
});

// GET /api/predictions  — logged-in user's predictions
router.get('/', protect, async (req, res, next) => {
  try {
    const predictions = await getPredictionsByUser(req.user.id);
    res.json({ success: true, data: predictions });
  } catch (err) { next(err); }
});

// GET /api/predictions/:id
router.get('/:id', protect, async (req, res, next) => {
  try {
    const prediction = await getPredictionById(req.params.id);
    if (!prediction) return res.status(404).json({ success: false, message: 'Prediction not found.' });
    res.json({ success: true, data: prediction });
  } catch (err) { next(err); }
});

module.exports = router;
