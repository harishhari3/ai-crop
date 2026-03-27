const express = require('express');
const { insertSoilData, getSoilById } = require('../models/soilModel');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// POST /api/soil
router.post('/', protect, async (req, res, next) => {
  try {
    const { nitrogen, phosphorus, potassium, ph, moisture } = req.body;
    if ([nitrogen, phosphorus, potassium, ph, moisture].some(v => v == null))
      return res.status(400).json({ success: false, message: 'All soil fields are required.' });

    const soil = await insertSoilData({ nitrogen, phosphorus, potassium, ph, moisture });
    res.status(201).json({ success: true, data: soil });
  } catch (err) { next(err); }
});

// GET /api/soil/:id
router.get('/:id', protect, async (req, res, next) => {
  try {
    const soil = await getSoilById(req.params.id);
    if (!soil) return res.status(404).json({ success: false, message: 'Soil record not found.' });
    res.json({ success: true, data: soil });
  } catch (err) { next(err); }
});

module.exports = router;
