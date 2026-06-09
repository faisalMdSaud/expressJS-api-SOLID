const express = require('express');
const helmet  = require('helmet');
const cors    = require('cors');
const requestLogger = require('./middlewares/requestLogger.middleware');
const errorHandler  = require('./middlewares/error.middleware');
const routes        = require('./routes');

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(requestLogger);

app.get('/health', (req, res) =>
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
);

app.use('/api/v1', routes);

//should be at the bottom
app.use(errorHandler);

module.exports = app;
