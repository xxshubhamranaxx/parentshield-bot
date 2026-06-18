const { getDevices, lockDevice } = require('../api');
async function handleLock(ctx, token) {
  try {
    const devices = await getDevices(token);
    if (!devices?.length) return ctx.reply('📱 No devices found.');
    await lockDevice(token, devices[0].id);
    await ctx.reply(`🔒 Lock sent! ${devices[0].child_name}'s screen will lock shortly.`);
  } catch (err) { await ctx.reply(`❌ Error: ${err.message}`); }
}
async function sendLock(ctx, token, deviceId, childName) {
  try { await lockDevice(token, deviceId); await ctx.reply(`🔒 Lock sent! ${childName}'s screen locking.`); }
  catch (err) { await ctx.reply(`❌ Failed: ${err.message}`); }
}
module.exports = { handleLock, sendLock };
