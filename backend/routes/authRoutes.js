const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, mobile, aadhaar, password, language } = req.body;
    if (!name || !mobile || !password) {
      return res.status(400).json({ error: 'name, mobile and password are required' });
    }
    const existing = await User.findOne({ mobile });
    if (existing) return res.status(400).json({ error: 'Mobile already registered' });

    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ name, mobile, aadhaar, password: hashed, language });
    await user.save();
    res.json({ message: 'Registered successfully', userId: user._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { mobile, password } = req.body;
    const user = await User.findOne({ mobile });
    if (!user) return res.status(400).json({ error: 'Invalid credentials' });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ error: 'Invalid credentials' });

    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token, user: { id: user._id, name: user.name, role: user.role, language: user.language } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
