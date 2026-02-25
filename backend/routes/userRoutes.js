const express = require('express');
const rateLimit = require('express-rate-limit');
const User = require('../models/User');
const { authMiddleware, requireRole } = require('../middleware/authMiddleware');
const validateObjectId = require('../middleware/validateObjectId');
const router = express.Router();

// Whitelist of fields safe to expose on public profile (minimal for health card display; _id excluded)
const PUBLIC_PROFILE_FIELDS = 'name dateOfBirth bloodGroup emergencyContact healthId photo mobile -_id';

const publicRouteLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 60,
  message: { error: 'Too many requests, try again later' },
  standardHeaders: true,
  legacyHeaders: false,
});

// Public route: worker health details by id (no auth). Rate-limited and field-restricted.
router.get('/public/:id', publicRouteLimiter, validateObjectId('id'), async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id)
      .select(PUBLIC_PROFILE_FIELDS)
      .lean();
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    next(err);
  }
});

router.get('/me', authMiddleware, async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-password').lean();
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ ...user, id: String(user._id), phone: user.mobile });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', authMiddleware, requireRole(['doctor', 'admin']), validateObjectId('id'), async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password').lean();
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json({ ...user, id: String(user._id), phone: user.mobile });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
