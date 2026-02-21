/**
 * Validate required environment variables. Call at server startup.
 */
function validateEnv() {
  const required = ['MONGO_URI', 'JWT_SECRET'];
  const missing = required.filter((key) => !process.env[key] || String(process.env[key]).trim() === '');
  if (missing.length) {
    console.error('Missing required environment variables:', missing.join(', '));
    console.error('Copy backend/.env.example to .env and set values.');
    process.exit(1);
  }
  const isProduction = process.env.NODE_ENV === 'production';
  if (isProduction && process.env.JWT_SECRET.length < 32) {
    console.error('JWT_SECRET must be at least 32 characters in production.');
    process.exit(1);
  }
  if (isProduction && (!process.env.CORS_ORIGIN || String(process.env.CORS_ORIGIN).trim() === '')) {
    console.warn('Production: set CORS_ORIGIN to your frontend origin(s), e.g. https://your-app.com');
  }
}

module.exports = { validateEnv };
