const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

const MIN_PASSWORD_LENGTH = 8;
const MOBILE_REGEX = /^[6-9]\d{9}$/;

function sanitize(str) {
  return typeof str === 'string' ? str.trim() : '';
}

router.post('/register', async (req, res, next) => {
  try {
    const name = sanitize(req.body.name);
    const mobile = sanitize(req.body.mobile).replace(/\s/g, '');
    const password = req.body.password;
    const aadhaar = req.body.aadhaar ? sanitize(String(req.body.aadhaar)) : undefined;
    const language = req.body.language ? sanitize(req.body.language) : undefined;

    if (!name || !mobile || !password) {
      return res.status(400).json({ error: 'Name, mobile and password are required' });
    }
    if (!MOBILE_REGEX.test(mobile)) {
      return res.status(400).json({ error: 'Invalid mobile number (10 digits, Indian format)' });
    }
    if (password.length < MIN_PASSWORD_LENGTH) {
      return res.status(400).json({ error: `Password must be at least ${MIN_PASSWORD_LENGTH} characters` });
    }

    const existing = await User.findOne({ mobile });
    if (existing) return res.status(400).json({ error: 'Mobile already registered' });

    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ name, mobile, aadhaar, password: hashed, language });
    await user.save();
    res.status(201).json({ message: 'Registered successfully', userId: user._id });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ error: 'Mobile or Aadhaar already registered' });
    }
    next(err);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const mobile = sanitize(String(req.body.mobile || '')).replace(/\s/g, '');
    const password = req.body.password;

    if (!mobile || !password) {
      return res.status(400).json({ error: 'Mobile and password are required' });
    }

    const user = await User.findOne({ mobile });
    if (!user) return res.status(400).json({ error: 'Invalid credentials' });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ error: 'Invalid credentials' });

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );
    res.json({
      token,
      user: {
        id: user._id,
        name: user.name,
        role: user.role,
        language: user.language,
      },
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
