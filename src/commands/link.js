const { setSession, clearSession, setParentToken } = require('../config/redis');
const { loginParent, linkTelegramAccount } = require('../api');
async function handleLink(ctx) {
  await clearSession(ctx.chat.id);
  await setSession(ctx.chat.id, { step: 'awaiting_email' });
  await ctx.reply('🔗 Enter your ParentShield email:');
}
async function handleLinkStep(ctx, session) {
  const chatId = ctx.chat.id;
  const text = ctx.message.text?.trim();
  if (session.step === 'awaiting_email') {
    if (!text?.includes('@')) { await ctx.reply('❌ Invalid email. Try again:'); return; }
    await setSession(chatId, { step: 'awaiting_password', email: text });
    await ctx.reply('✅ Email saved!\n\nNow enter your password:');
    return;
  }
  if (session.step === 'awaiting_password') {
    const { email } = session;
    await ctx.deleteMessage().catch(() => {});
    const m = await ctx.reply('🔄 Logging in...');
    try {
      const data = await loginParent(email, text);
      await linkTelegramAccount(data.access_token, chatId);
      await setParentToken(chatId, data.access_token);
      await clearSession(chatId);
      await ctx.telegram.editMessageText(chatId, m.message_id, null, `✅ Linked! Welcome ${data.parent.full_name}!\n\nTry /status`);
    } catch (err) {
      await clearSession(chatId);
      await ctx.telegram.editMessageText(chatId, m.message_id, null, '❌ Login failed. Try /link again.');
    }
  }
}
module.exports = { handleLink, handleLinkStep };
