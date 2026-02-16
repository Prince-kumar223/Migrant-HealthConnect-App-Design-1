const express = require('express');
const HealthRecord = require('../models/HealthRecord');
const { authMiddleware, requireRole } = require('../middleware/authMiddleware');
const router = express.Router();

// Create or update health record for authenticated user (worker or doctor acting on behalf)
router.post('/', authMiddleware, async (req, res) => {
  try {
    // Workers can only create/update their own record; doctors/admins can act on behalf of a user
    const requestedUserId = req.body.userId || req.user.id;
    const isDoctorOrAdmin = ['doctor', 'admin'].includes(req.user.role);
    const userId = isDoctorOrAdmin ? requestedUserId : req.user.id;
    if (userId !== req.user.id && !isDoctorOrAdmin) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    const { history, prescriptions, labReports, vaccinations, qrCodeId } = req.body;

    const rec = await HealthRecord.findOneAndUpdate(
      { userId },
      { history, prescriptions, labReports, vaccinations, qrCodeId, lastUpdated: Date.now() },
      { upsert: true, new: true }
    );
    res.json(rec);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get record by userId - doctors/admins or owner
router.get('/:userId', authMiddleware, async (req, res) => {
  try {
    const targetId = req.params.userId;
    // allow if owner or doctor/admin
    if (req.user.id !== targetId && !['doctor','admin'].includes(req.user.role)) {
      return res.status(403).json({ error: 'Forbidden' });
    }
    const rec = await HealthRecord.findOne({ userId: targetId });
    if (!rec) return res.status(404).json({ error: 'Record not found' });
    res.json(rec);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
