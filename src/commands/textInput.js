const { getSession } = require('../config/redis');
const { handleLinkStep } = require('./link');
async function handleTextInput(ctx) {
  const session = await getSession(ctx.chat.id);
  if (!session) return;
  if (['awaiting_email', 'awaiting_password'].includes(session.step)) await handleLinkStep(ctx, session);
}
module.exports = { handleTextInput };
