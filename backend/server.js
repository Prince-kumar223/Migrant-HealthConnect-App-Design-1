const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const connectDB = require('./config/db');
const { validateEnv } = require('./config/env');
const errorHandler = require('./middleware/errorHandler');

dotenv.config();
validateEnv();

const app = express();

const isProduction = process.env.NODE_ENV === 'production';
const corsOrigin = process.env.CORS_ORIGIN;
const allowedOrigin = corsOrigin
  ? corsOrigin.split(',').map((o) => o.trim()).filter(Boolean)
  : (isProduction ? [] : true);
if (isProduction && (!corsOrigin || allowedOrigin.length === 0)) {
  console.warn('Production: CORS_ORIGIN should be set (e.g. https://your-frontend.com).');
}
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: allowedOrigin, credentials: true, methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'], allowedHeaders: ['Content-Type', 'Authorization'] }));
app.use(express.json({ limit: '1mb' }));

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { error: 'Too many attempts, try again later' },
  standardHeaders: true,
  legacyHeaders: false,
});

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 200,
  message: { error: 'Too many requests, try again later' },
  standardHeaders: true,
  legacyHeaders: false,
});

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'API is running successfully' });
});

// Health check: verifies database connection (for monitoring / startup checks)
app.get('/api/health', (req, res) => {
  const dbState = mongoose.connection.readyState;
  const connected = dbState === 1; // 0=disconnected, 1=connected, 2=connecting, 3=disconnecting
  const status = connected ? 'ok' : 'degraded';
  res.status(connected ? 200 : 503).json({
    status,
    database: connected ? 'connected' : 'disconnected',
    dbState,
  });
});

app.use('/api/auth', authLimiter, require('./routes/authRoutes'));
app.use('/api', apiLimiter);
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/records', require('./routes/recordRoutes'));

app.use(errorHandler);

const PORT = process.env.PORT || 5000;
(async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} (${process.env.NODE_ENV || 'development'})`);
  });
})();
