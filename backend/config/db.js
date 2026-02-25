const mongoose = require('mongoose');

const connectDB = async () => {
  // Read MONGO_URI here (inside the function), after dotenv.config() has run in server.js
  const uri = process.env.MONGO_URI;
  if (!uri || typeof uri !== 'string' || !uri.trim()) {
    console.error('MONGO_URI is missing or empty. Set it in backend/.env');
    process.exit(1);
  }

  try {
    const conn = await mongoose.connect(uri.trim(), {
      serverSelectionTimeoutMS: 10000,
      maxPoolSize: 10,
      family: 4, // Force IPv4
      tls: true,
      tlsAllowInvalidCertificates: true, // Sometimes helps with corporate/specific firewalls
    });
    console.log(`✅ MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    if (err.message?.includes('ENOTFOUND')) {
      console.error('Check: valid host, internet connection, and Atlas IP access list.');
    }
    if (err.message?.includes('auth failed')) {
      console.error('Check: username, password (special chars URL-encoded, e.g. @ → %40), and DB user permissions.');
    }
    process.exit(1);
  }
};

module.exports = connectDB;
