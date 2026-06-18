const { createClient } = require('redis');
const { logger } = require('./logger');

let client;

async function connectRedis() {
  client = createClient({ url: process.env.REDIS_URL || 'redis://localhost:6379' });
  client.on('error', (err) => logger.error('Redis error:', err));
  await client.connect();
  logger.info('✅ Redis connected');
}

async function setSession(chatId, data, ttlSeconds = 300) {
  await client.setEx(`bot_session:${chatId}`, ttlSeconds, JSON.stringify(data));
}

async function getSession(chatId) {
  const val = await client.get(`bot_session:${chatId}`);
  return val ? JSON.parse(val) : null;
}

async function clearSession(chatId) {
  await client.del(`bot_session:${chatId}`);
}

async function setParentToken(chatId, token, ttlSeconds = 86400 * 30) {
  await client.setEx(`bot_token:${chatId}`, ttlSeconds, token);
}

async function getParentToken(chatId) {
  return await client.get(`bot_token:${chatId}`);
}

async function clearParentToken(chatId) {
  await client.del(`bot_token:${chatId}`);
}

module.exports = {
  connectRedis,
  setSession, getSession, clearSession,
  setParentToken, getParentToken, clearParentToken,
};
