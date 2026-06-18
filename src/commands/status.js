const { getDevices, getDeviceStatus } = require('../api');
const { formatStatusMessage } = require('../helpers');
async function handleStatus(ctx, token) {
  try {
    const devices = await getDevices(token);
    if (!devices?.length) return ctx.reply('📱 No devices found.');
    const device = await getDeviceStatus(token, devices[0].id);
    await ctx.reply(formatStatusMessage(device));
  } catch (err) { await ctx.reply(`❌ Error: ${err.message}`); }
}
module.exports = { handleStatus };
