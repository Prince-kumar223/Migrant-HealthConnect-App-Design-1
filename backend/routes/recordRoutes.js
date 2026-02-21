const express = require('express');
const mongoose = require('mongoose');
const HealthRecord = require('../models/HealthRecord');
const { authMiddleware } = require('../middleware/authMiddleware');
const validateObjectId = require('../middleware/validateObjectId');
const router = express.Router();

function isValidObjectId(id) {
  return id && mongoose.Types.ObjectId.isValid(id);
}

router.post('/', authMiddleware, async (req, res, next) => {
  try {
    const requestedUserId = req.body.userId || req.user.id;
    const isDoctorOrAdmin = ['doctor', 'admin'].includes(req.user.role);
    const userId = isDoctorOrAdmin ? requestedUserId : req.user.id;

    if (!isValidObjectId(userId)) {
      return res.status(400).json({ error: 'Invalid user ID' });
    }
    if (userId !== req.user.id && !isDoctorOrAdmin) {
      return res.status(403).json({ error: 'Forbidden' });
    }

    const { history, prescriptions, labReports, vaccinations, qrCodeId } = req.body;
    const update = {
      history,
      prescriptions: Array.isArray(prescriptions) ? prescriptions : undefined,
      labReports: Array.isArray(labReports) ? labReports : undefined,
      vaccinations: Array.isArray(vaccinations) ? vaccinations : undefined,
      qrCodeId,
      lastUpdated: new Date(),
    };
    Object.keys(update).forEach((k) => update[k] === undefined && delete update[k]);

    const rec = await HealthRecord.findOneAndUpdate(
      { userId },
      { ...update, userId },
      { upsert: true, new: true }
    );
    res.json(rec);
  } catch (err) {
    next(err);
  }
});

router.get('/:userId', authMiddleware, validateObjectId('userId'), async (req, res, next) => {
  try {
    const targetId = req.params.userId;
    if (req.user.id !== targetId && !['doctor', 'admin'].includes(req.user.role)) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    const rec = await HealthRecord.findOne({ userId: targetId });
    if (!rec) return res.status(404).json({ error: 'Record not found' });
    res.json(rec);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
