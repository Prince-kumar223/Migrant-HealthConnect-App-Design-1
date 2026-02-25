const express = require('express');
const mongoose = require('mongoose');
const HealthRecord = require('../models/HealthRecord');
const { authMiddleware } = require('../middleware/authMiddleware');
const validateObjectId = require('../middleware/validateObjectId');
const router = express.Router();

function toObjectId(id) {
  if (!id || !mongoose.Types.ObjectId.isValid(id)) return null;
  return typeof id === 'string' ? new mongoose.Types.ObjectId(id) : id;
}

router.post('/', authMiddleware, async (req, res, next) => {
  try {
    const requestedUserId = req.body.userId || req.user.id;
    const isDoctorOrAdmin = ['doctor', 'admin'].includes(req.user.role);
    const userIdRaw = isDoctorOrAdmin ? requestedUserId : req.user.id;
    const userId = toObjectId(userIdRaw);

    if (!userId) {
      return res.status(400).json({ error: 'Invalid user ID' });
    }
    if (String(userId) !== String(req.user.id) && !isDoctorOrAdmin) {
      return res.status(403).json({ error: 'Forbidden' });
    }

    const update = { lastUpdated: new Date(), userId };
    if (typeof req.body.history === 'string') update.history = req.body.history.slice(0, 5000);
    if (Array.isArray(req.body.prescriptions)) update.prescriptions = req.body.prescriptions.slice(0, 100);
    if (Array.isArray(req.body.labReports)) update.labReports = req.body.labReports.slice(0, 100);
    if (Array.isArray(req.body.vaccinations)) update.vaccinations = req.body.vaccinations.slice(0, 100);
    if (req.body.qrCodeId != null) update.qrCodeId = String(req.body.qrCodeId).slice(0, 64);

    const rec = await HealthRecord.findOneAndUpdate(
      { userId },
      update,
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
    const userId = toObjectId(targetId);
    if (!userId) return res.status(400).json({ error: 'Invalid user ID' });
    const rec = await HealthRecord.findOne({ userId });
    if (!rec) return res.status(404).json({ error: 'Record not found' });
    res.json(rec);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
