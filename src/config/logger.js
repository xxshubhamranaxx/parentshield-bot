const winston = require('winston');

const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.colorize(),
    winston.format.simple()
  ),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'logs/bot-error.log', level: 'error' }),
    new winston.transports.File({ filename: 'logs/bot-combined.log' }),
  ],
});

module.exports = { logger };
