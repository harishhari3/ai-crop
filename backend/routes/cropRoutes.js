const express = require('express');
const { getAllCrops, getCropById, getCropByName } = require('../models/cropModel');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// GET /api/crops
router.get('/', protect, async (req, res, next) => {
  try {
    const crops = await getAllCrops();
    res.json({ success: true, data: crops });
  } catch (err) { next(err); }
});

// GET /api/crops/:id
router.get('/:id', protect, async (req, res, next) => {
  try {
    const crop = await getCropById(req.params.id);
    if (!crop) return res.status(404).json({ success: false, message: 'Crop not found.' });
    res.json({ success: true, data: crop });
  } catch (err) { next(err); }
});

module.exports = router;
