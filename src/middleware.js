const { getParentToken } = require('./config/redis');
function requireLinked(handler) {
  return async (ctx) => {
    const token = await getParentToken(ctx.chat.id);
    if (!token) { await ctx.reply('🔗 Not linked! Use /link first.'); return; }
    await handler(ctx, token);
  };
}
module.exports = { requireLinked };
