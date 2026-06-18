const { getDevices, getDailyReport, getWeeklyReport } = require('../api');
const { formatDailyReport, formatWeeklyReport } = require('../helpers');
async function handleReport(ctx, token) {
  try {
    const devices = await getDevices(token);
    if (!devices?.length) return ctx.reply('📱 No devices found.');
    await ctx.reply('📈 Select report:', { reply_markup: { inline_keyboard: [
      [{ text: '📊 Today', callback_data: `report_daily:${devices[0].id}` }, { text: '📅 Weekly', callback_data: `report_weekly:${devices[0].id}` }],
      [{ text: '❌ Cancel', callback_data: 'cancel' }],
    ]}});
  } catch (err) { await ctx.reply(`❌ Error: ${err.message}`); }
}
async function sendDailyReport(ctx, token, deviceId) {
  try { const data = await getDailyReport(token, deviceId); await ctx.reply(formatDailyReport(data)); }
  catch (err) { await ctx.reply(`❌ ${err.message}`); }
}
async function sendWeeklyReport(ctx, token, deviceId) {
  try { const data = await getWeeklyReport(token, deviceId); await ctx.reply(formatWeeklyReport(data)); }
  catch (err) { await ctx.reply(`❌ ${err.message}`); }
}
module.exports = { handleReport, sendDailyReport, sendWeeklyReport };
