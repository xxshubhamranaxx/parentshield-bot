const axios = require('axios');
const { logger } = require('./config/logger');

const BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000';

function createApiClient(token) {
  const client = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  });
  client.interceptors.response.use(
    (res) => res,
    (err) => {
      const message = err.response?.data?.error || err.message;
      throw { status: err.response?.status, message };
    }
  );
  return client;
}

async function loginParent(email, password) {
  const res = await createApiClient(null).post('/api/auth/login', { email, password });
  return res.data;
}

async function linkTelegramAccount(token, telegramChatId) {
  const res = await createApiClient(token).post('/api/auth/link-telegram', { telegram_chat_id: telegramChatId });
  return res.data;
}

async function getDevices(token) {
  const res = await createApiClient(token).get('/api/devices');
  return res.data.devices;
}

async function getDeviceStatus(token, deviceId) {
  const res = await createApiClient(token).get(`/api/devices/${deviceId}`);
  return res.data.device;
}

async function lockDevice(token, deviceId) {
  const res = await createApiClient(token).post(`/api/devices/${deviceId}/lock`);
  return res.data;
}

async function unlockDevice(token, deviceId) {
  const res = await createApiClient(token).post(`/api/devices/${deviceId}/unlock`);
  return res.data;
}

async function getLatestLocation(token, deviceId) {
  const res = await createApiClient(token).get(`/api/location/${deviceId}/latest`);
  return res.data.location;
}

async function requestLocation(token, deviceId) {
  const res = await createApiClient(token).post(`/api/location/${deviceId}/request`);
  return res.data;
}

async function getDailyReport(token, deviceId, date) {
  const params = date ? `?date=${date}` : '';
  const res = await createApiClient(token).get(`/api/reports/${deviceId}/usage${params}`);
  return res.data;
}

async function getWeeklyReport(token, deviceId) {
  const res = await createApiClient(token).get(`/api/reports/${deviceId}/usage/weekly`);
  return res.data;
}

async function getAppRules(token, deviceId) {
  const res = await createApiClient(token).get(`/api/rules/${deviceId}/apps`);
  return res.data.rules;
}

async function blockApp(token, deviceId, packageName, appName) {
  const res = await createApiClient(token).post(`/api/rules/${deviceId}/apps`, {
    package_name: packageName, app_name: appName, rule_type: 'block',
  });
  return res.data;
}

async function unblockApp(token, deviceId, ruleId) {
  const res = await createApiClient(token).delete(`/api/rules/${deviceId}/apps/${ruleId}`);
  return res.data;
}

module.exports = {
  loginParent, linkTelegramAccount,
  getDevices, getDeviceStatus,
  lockDevice, unlockDevice,
  getLatestLocation, requestLocation,
  getDailyReport, getWeeklyReport,
  getAppRules, blockApp, unblockApp,
};
