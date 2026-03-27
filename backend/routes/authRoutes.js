const express  = require('express');
const jwt      = require('jsonwebtoken');
const { createUser, findByEmail } = require('../models/userModel');

const router = express.Router();

// POST /api/auth/register
router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password)
      return res.status(400).json({ success: false, message: 'name, email and password are required.' });

    const existing = await findByEmail(email);
    if (existing)
      return res.status(409).json({ success: false, message: 'Email already registered.' });

    const user = await createUser({ name, email, password, role });
    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );
    res.status(201).json({ success: true, token, user });
  } catch (err) { next(err); }
});

// POST /api/auth/login
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ success: false, message: 'email and password are required.' });

    const user = await findByEmail(email);
    if (!user)
      return res.status(401).json({ success: false, message: 'Invalid credentials.' });

    const bcrypt = require('bcryptjs');
    const match  = await bcrypt.compare(password, user.password_hash);
    if (!match)
      return res.status(401).json({ success: false, message: 'Invalid credentials.' });

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
    );
    const { password_hash, ...safeUser } = user;
    res.json({ success: true, token, user: safeUser });
  } catch (err) { next(err); }
});

module.exports = router;
