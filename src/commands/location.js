const { getDevices, getLatestLocation, requestLocation } = require('../api');
async function handleLocation(ctx, token) {
  try {
    const devices = await getDevices(token);
    if (!devices?.length) return ctx.reply('📱 No devices found.');
    await showLocation(ctx, token, devices[0].id, devices[0].child_name);
  } catch (err) { await ctx.reply(`❌ Error: ${err.message}`); }
}
async function showLocation(ctx, token, deviceId, childName) {
  const m = await ctx.reply('📍 Fetching location...');
  try {
    await requestLocation(token, deviceId).catch(() => {});
    await new Promise((r) => setTimeout(r, 3000));
    const loc = await getLatestLocation(token, deviceId);
    if (!loc) { await ctx.telegram.editMessageText(ctx.chat.id, m.message_id, null, '📍 No location data yet.'); return; }
    const timeStr = new Date(loc.recorded_at).toLocaleString('en-IN');
    await ctx.telegram.editMessageText(ctx.chat.id, m.message_id, null, `📍 ${childName}'s Location\n\n🕐 ${timeStr}\n🎯 ±${loc.accuracy_meters?.toFixed(0) || '?'}m`);
    await ctx.replyWithLocation(parseFloat(loc.latitude), parseFloat(loc.longitude));
    await ctx.reply(`🗺 https://maps.google.com/maps?q=${loc.latitude},${loc.longitude}`);
  } catch (err) { await ctx.telegram.editMessageText(ctx.chat.id, m.message_id, null, `❌ ${err.message}`); }
}
module.exports = { handleLocation, showLocation };
