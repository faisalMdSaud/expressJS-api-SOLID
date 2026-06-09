const mongoose = require('mongoose');
const { mongoUri } = require('./index');
const logger = require('../utils/logger');

const connectMongo = async () => {
  try {
    await mongoose.connect(mongoUri, { maxPoolSize: 10, serverSelectionTimeoutMS: 5000 });
    logger.info('MongoDB connected');
  } catch (err) {
    logger.error('MongoDB connection failed:', err.message);
    process.exit(1);
  }
};

mongoose.connection.on('disconnected', () => logger.warn('MongoDB disconnected'));
mongoose.connection.on('reconnected',  () => logger.info('MongoDB reconnected'));

module.exports = connectMongo;
