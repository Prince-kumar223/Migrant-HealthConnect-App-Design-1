const express = require('express');
const User = require('../models/User');
const { authMiddleware, requireRole } = require('../middleware/authMiddleware');
const router = express.Router();

// Get own profile
router.get('/me', authMiddleware, async (req, res) => {
  const user = await User.findById(req.user.id).select('-password');
  res.json(user);
});

// Get user by id (admin/doctor)
router.get('/:id', authMiddleware, requireRole(['doctor','admin']), async (req, res) => {
  const user = await User.findById(req.params.id).select('-password');
  if (!user) return res.status(404).json({ error: 'User not found' });
  res.json(user);
});

module.exports = router;
