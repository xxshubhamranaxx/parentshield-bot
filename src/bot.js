require('dotenv').config();
const { Telegraf } = require('telegraf');
const { logger } = require('./config/logger');
const { connectRedis } = require('./config/redis');
const { requireLinked } = require('./middleware');
const { handleStart } = require('./commands/start');
const { handleLink } = require('./commands/link');
const { handleStatus } = require('./commands/status');
const { handleLocation } = require('./commands/location');
const { handleLock } = require('./commands/lock');
const { handleReport } = require('./commands/report');
const { handleHelp } = require('./commands/help');
const { handleLogout } = require('./commands/logout');
const { handleTextInput } = require('./commands/textInput');
const { setupCallbacks } = require('./callbacks');
const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
if (!BOT_TOKEN) { logger.error('No token'); process.exit(1); }
const bot = new Telegraf(BOT_TOKEN);
async function start() {
  try {
    await connectRedis();
    bot.start((ctx) => handleStart(ctx));
    bot.command('link', (ctx) => handleLink(ctx));
    bot.command('help', (ctx) => handleHelp(ctx));
    bot.command('status', requireLinked(handleStatus));
    bot.command('location', requireLinked(handleLocation));
    bot.command('lock', requireLinked(handleLock));
    bot.command('report', requireLinked(handleReport));
    bot.command('logout', requireLinked(handleLogout));
    bot.on('text', async (ctx) => { if (!ctx.message.text.startsWith('/')) await handleTextInput(ctx); });
    setupCallbacks(bot);
    await bot.launch();
    const me = await bot.telegram.getMe();
    logger.info(`✅ Bot running as @${me.username}`);
    process.once('SIGINT', () => bot.stop('SIGINT'));
    process.once('SIGTERM', () => bot.stop('SIGTERM'));
  } catch (err) { logger.error('Failed:', err); process.exit(1); }
}
start();
