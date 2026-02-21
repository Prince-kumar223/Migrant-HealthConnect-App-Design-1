const mongoose = require('mongoose');

/**
 * Middleware to validate MongoDB ObjectId in req.params.
 * Use: router.get('/:id', validateObjectId('id'), handler)
 */
function validateObjectId(paramName = 'id') {
  return (req, res, next) => {
    const value = req.params[paramName];
    if (!value || !mongoose.Types.ObjectId.isValid(value)) {
      return res.status(400).json({ error: 'Invalid ID' });
    }
    next();
  };
}

module.exports = validateObjectId;
