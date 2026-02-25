const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const router = express.Router();

const MIN_PASSWORD_LENGTH = 8;
const MAX_PASSWORD_LENGTH = 128;
const MAX_NAME_LENGTH = 100;
const MOBILE_REGEX = /^[6-9]\d{9}$/;

function sanitize(str, maxLen = 0) {
  if (typeof str !== 'string') return '';
  const t = str.trim();
  return maxLen ? t.slice(0, maxLen) : t;
}

router.post('/register', async (req, res, next) => {
  try {
    const name = sanitize(req.body.name, MAX_NAME_LENGTH);
    const mobile = sanitize(req.body.mobile).replace(/\s/g, '');
    const email = sanitize(req.body.email, 100);
    const password = typeof req.body.password === 'string' ? req.body.password : '';
    const aadhaar = req.body.aadhaar ? sanitize(String(req.body.aadhaar), 12) : undefined;
    const role = sanitize(req.body.role) || 'worker';
    const language = req.body.language ? sanitize(String(req.body.language), 10) : undefined;
    const gender = req.body.gender ? sanitize(String(req.body.gender), 10) : undefined;
    const dateOfBirth = req.body.dateOfBirth ? sanitize(String(req.body.dateOfBirth), 20) : undefined;
    const bloodGroup = req.body.bloodGroup ? sanitize(String(req.body.bloodGroup), 5) : undefined;
    const currentState = req.body.currentState ? sanitize(String(req.body.currentState), 100) : undefined;
    const currentDistrict = req.body.currentDistrict ? sanitize(String(req.body.currentDistrict), 100) : undefined;
    const homeState = req.body.homeState ? sanitize(String(req.body.homeState), 100) : undefined;
    const homeDistrict = req.body.homeDistrict ? sanitize(String(req.body.homeDistrict), 100) : undefined;
    const workSector = req.body.workSector ? sanitize(String(req.body.workSector), 100) : undefined;
    const emergencyContact = req.body.emergencyContact ? sanitize(String(req.body.emergencyContact), 20) : undefined;
    const healthId = req.body.healthId ? sanitize(String(req.body.healthId), 32) : undefined;
    const photo = req.body.photo ? sanitize(String(req.body.photo), 500) : undefined;

    if (!name || !mobile || !password) {
      return res.status(400).json({ error: 'Name, mobile and password are required' });
    }
    if (!MOBILE_REGEX.test(mobile)) {
      return res.status(400).json({ error: 'Invalid mobile number (10 digits, Indian format)' });
    }
    if (password.length < MIN_PASSWORD_LENGTH) {
      return res.status(400).json({ error: `Password must be at least ${MIN_PASSWORD_LENGTH} characters` });
    }
    if (password.length > MAX_PASSWORD_LENGTH) {
      return res.status(400).json({ error: 'Invalid request' });
    }

    const existing = await User.findOne({ mobile });
    if (existing) return res.status(400).json({ error: 'Mobile already registered' });

    const hashed = await bcrypt.hash(password, 10);
    const user = new User({
      name,
      mobile,
      email,
      aadhaar,
      password: hashed,
      role,
      language,
      gender,
      dateOfBirth,
      bloodGroup,
      currentState,
      currentDistrict,
      homeState,
      homeDistrict,
      workSector,
      emergencyContact,
      healthId,
      photo,
    });
    await user.save();
    const safeUser = user.toObject ? user.toObject() : user;
    delete safeUser.password;
    safeUser.id = safeUser._id;
    safeUser.phone = safeUser.mobile;
    res.status(201).json({ message: 'Registered successfully', userId: user._id, user: safeUser });
  } catch (err) {
    console.error('Register error:', err.message, err.stack);
    if (err.code === 11000) {
      return res.status(400).json({ error: 'Mobile or Aadhaar already registered' });
    }
    next(err);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const mobile = sanitize(String(req.body.mobile || '')).replace(/\s/g, '');
    const password = typeof req.body.password === 'string' ? req.body.password : '';

    if (!mobile || !password) {
      return res.status(400).json({ error: 'Mobile and password are required' });
    }
    if (password.length > MAX_PASSWORD_LENGTH) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }

    const user = await User.findOne({ mobile });
    if (!user) return res.status(400).json({ error: 'Invalid credentials' });

    const ok = await bcrypt.compare(password, user.password);
    if (!ok) return res.status(400).json({ error: 'Invalid credentials' });

    const expiresIn = process.env.JWT_EXPIRY || '7d';
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn }
    );
    const fullUser = await User.findById(user._id).select('-password').lean();
    const userResponse = { ...fullUser, id: String(fullUser._id), phone: fullUser.mobile };
    res.json({ token, user: userResponse });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
