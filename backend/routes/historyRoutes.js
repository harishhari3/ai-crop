const express = require('express');
const { getHistoryByUser } = require('../models/historyModel');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

// GET /api/history  — logged-in user's history
router.get('/', protect, async (req, res, next) => {
  try {
    const history = await getHistoryByUser(req.user.id);
    res.json({ success: true, data: history });
  } catch (err) { next(err); }
});

module.exports = router;
