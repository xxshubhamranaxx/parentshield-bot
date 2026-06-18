const { getParentToken } = require('./config/redis');
const { getDeviceStatus, unlockDevice } = require('./api');
const { showLocation } = require('./commands/location');
const { sendLock } = require('./commands/lock');
const { sendDailyReport, sendWeeklyReport } = require('./commands/report');
const { formatStatusMessage } = require('./helpers');
const { logger } = require('./config/logger');
function setupCallbacks(bot) {
  bot.on('callback_query', async (ctx) => {
    const data = ctx.callbackQuery.data;
    await ctx.answerCbQuery();
    if (data === 'cancel') { await ctx.editMessageText('❌ Cancelled.'); return; }
    const token = await getParentToken(ctx.chat.id);
    if (!token) { await ctx.reply('❌ Session expired. Use /link'); return; }
    try {
      const [action, ...args] = data.split(':');
      switch (action) {
        case 'status': { const d = await getDeviceStatus(token, args[0]); await ctx.editMessageText(formatStatusMessage(d)); break; }
        case 'location': { await ctx.deleteMessage().catch(()=>{}); await showLocation(ctx, token, args[0], 'Child'); break; }
        case 'lock': { await sendLock(ctx, token, args[0], 'Child'); await ctx.deleteMessage().catch(()=>{}); break; }
        case 'unlock': { await unlockDevice(token, args[0]); await ctx.editMessageText('🔓 Unlock sent!'); break; }
        case 'report_daily': { await ctx.deleteMessage().catch(()=>{}); await sendDailyReport(ctx, token, args[0]); break; }
        case 'report_weekly': { await ctx.deleteMessage().catch(()=>{}); await sendWeeklyReport(ctx, token, args[0]); break; }
        default: logger.warn(`Unknown: ${action}`);
      }
    } catch (err) { await ctx.reply(`❌ Error: ${err.message}`); }
  });
}
module.exports = { setupCallbacks };
