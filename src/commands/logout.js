const { clearParentToken, clearSession } = require('../config/redis');
async function handleLogout(ctx, token) {
  await clearParentToken(ctx.chat.id);
  await clearSession(ctx.chat.id);
  await ctx.reply('👋 Logged out! Use /link to reconnect.');
}
module.exports = { handleLogout };
