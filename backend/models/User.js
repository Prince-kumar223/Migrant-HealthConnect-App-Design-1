const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  mobile: { type: String, required: true, unique: true },
  aadhaar: { type: String, unique: true, sparse: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['worker','doctor','admin'], default: 'worker' },
  language: { type: String, default: 'hi' },
  // Optional worker health details (for public QR profile)
  dateOfBirth: { type: String },
  bloodGroup: { type: String },
  emergencyContact: { type: String },
  healthId: { type: String },
  photo: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
