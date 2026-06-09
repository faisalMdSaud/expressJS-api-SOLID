const logger = require('../utils/logger');

module.exports = (err, req, res, next) => {
  logger.error(`${err.message} — ${req.method} ${req.path}`);

  const status = err.statusCode || err.status || 500;

  if (err.code === 'P2025') {
    return res.status(404).json({ success: false, message: 'Record not found' });
  }
  if (err.code === 'P2002') {
    return res.status(409).json({ success: false, message: 'Duplicate value — already exists' });
  }

  res.status(status).json({
    success: false,
    message: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};
