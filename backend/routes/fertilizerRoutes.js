const express = require('express');
const { getFertilizersByCrop, getAllFertilizers } = require('../models/fertilizerModel');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// GET /api/fertilizers
router.get('/', protect, async (req, res, next) => {
  try {
    const fertilizers = await getAllFertilizers();
    res.json({ success: true, data: fertilizers });
  } catch (err) { next(err); }
});

// GET /api/fertilizers/crop/:crop_id
router.get('/crop/:crop_id', protect, async (req, res, next) => {
  try {
    const fertilizers = await getFertilizersByCrop(req.params.crop_id);
    res.json({ success: true, data: fertilizers });
  } catch (err) { next(err); }
});

module.exports = router;
