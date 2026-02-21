/**
 * Global error handler. Prevents leaking stack traces in production.
 */
function errorHandler(err, req, res, next) {
  let status = err.statusCode || 500;
  let message = err.message || 'Internal server error';

  if (err.name === 'ValidationError') {
    status = 400;
    message = Object.values(err.errors || {}).map((e) => e.message).join('; ') || message;
  } else if (err.name === 'CastError') {
    status = 400;
    message = 'Invalid ID';
  }

  if (status >= 500) {
    console.error('Server error:', err.message);
    if (process.env.NODE_ENV !== 'production') {
      console.error(err.stack);
    }
    if (process.env.NODE_ENV === 'production') {
      message = 'Internal server error';
    }
  }

  res.status(status).json({ error: message });
}

module.exports = errorHandler;
