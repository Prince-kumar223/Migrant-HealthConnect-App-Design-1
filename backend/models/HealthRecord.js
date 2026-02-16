const mongoose = require('mongoose');

const healthRecordSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  history: { type: String },
  prescriptions: { type: [String], default: [] },
  labReports: { type: [String], default: [] },
  vaccinations: { type: [String], default: [] },
  qrCodeId: { type: String }, // optional QR identifier for smart card
  lastUpdated: { type: Date, default: Date.now }
});

module.exports = mongoose.model('HealthRecord', healthRecordSchema);
