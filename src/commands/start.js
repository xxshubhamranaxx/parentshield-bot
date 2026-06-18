const { getParentToken } = require('../config/redis');
async function handleStart(ctx) {
  const token = await getParentToken(ctx.chat.id);
  if (token) { await ctx.reply('👋 Welcome back!\n\n/status - Device status\n/location - Location\n/lock - Lock screen\n/report - Usage\n/help - All commands'); return; }
  await ctx.reply('🛡️ Welcome to ParentShield!\n\nUse /link to connect your account.');
}
module.exports = { handleStart };
