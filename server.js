require('dotenv').config();
const app          = require('./src/app');
const connectMongo = require('./src/config/mongo.client');
const prisma       = require('./src/config/prisma.client');
const logger       = require('./src/utils/logger');
const { port }     = require('./src/config');

async function bootstrap() {
  await connectMongo();

  await prisma.$connect(); // $ for system control  means whole db... not a singe model or table
  logger.info('PostgreSQL connected via Prisma');

  app.listen(port, () => {
    logger.info(`Server running on http://localhost:${port}`);
    logger.info(`Environment: ${process.env.NODE_ENV}`);
  });
}

bootstrap().catch((err) => {
  logger.error('Failed to start server:', err);
  process.exit(1); // Intentionally crash app
});
