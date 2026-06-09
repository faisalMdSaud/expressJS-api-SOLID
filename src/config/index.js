require('dotenv').config();

module.exports = {
  port:        process.env.PORT           || 3000,
  nodeEnv:     process.env.NODE_ENV       || 'development',
  jwtSecret:   process.env.JWT_SECRET     || 'fallback_secret',
  jwtExpires:  process.env.JWT_EXPIRES_IN || '7d',
  databaseUrl: process.env.DATABASE_URL,
  mongoUri:    process.env.MONGO_URI,
};
