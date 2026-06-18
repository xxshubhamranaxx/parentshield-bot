async function handleHelp(ctx) {
  await ctx.reply('🛡️ ParentShield Commands\n\n/link — Link account\n/status — Device status\n/location — Get location\n/lock — Lock screen\n/report — Usage reports\n/logout — Unlink\n/help — This menu');
}
module.exports = { handleHelp };
