const express = require('express');
const User = require('../models/User');
const { authMiddleware, requireRole } = require('../middleware/authMiddleware');
const validateObjectId = require('../middleware/validateObjectId');
const router = express.Router();

router.get('/me', authMiddleware, async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', authMiddleware, requireRole(['doctor', 'admin']), validateObjectId('id'), async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
