const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  mobile: { type: String, required: true, unique: true },
  email: { type: String },
  aadhaar: { type: String, unique: true, sparse: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['worker', 'doctor', 'hospital', 'admin'], default: 'worker' },
  language: { type: String, default: 'hi' },
  // Personal details
  gender: { type: String },
  dateOfBirth: { type: String },
  bloodGroup: { type: String },
  // Location details
  currentState: { type: String },
  currentDistrict: { type: String },
  homeState: { type: String },
  homeDistrict: { type: String },
  // Work details
  workSector: { type: String },
  // Health & emergency
  emergencyContact: { type: String },
  healthId: { type: String },
  photo: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', userSchema);
