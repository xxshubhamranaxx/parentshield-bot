function deviceListKeyboard(devices, action) {
  if (!devices?.length) return null;
  return {
    inline_keyboard: [
      ...devices.map((d) => ([{
        text: `📱 ${d.child_name} — ${d.device_name}`,
        callback_data: `${action}:${d.id}`,
      }])),
      [{ text: '❌ Cancel', callback_data: 'cancel' }],
    ],
  };
}

function mainMenuKeyboard() {
  return {
    inline_keyboard: [
      [{ text: '📊 Status', callback_data: 'menu:status' }, { text: '📍 Location', callback_data: 'menu:location' }],
      [{ text: '🔒 Lock', callback_data: 'menu:lock' }, { text: '🔓 Unlock', callback_data: 'menu:unlock' }],
      [{ text: '📈 Report', callback_data: 'menu:report' }, { text: '❓ Help', callback_data: 'menu:help' }],
    ],
  };
}

function blockedAppsKeyboard(rules) {
  if (!rules?.length) return null;
  const keyboard = rules.filter((r) => r.rule_type === 'block').map((r) => ([{
    text: `🚫 ${r.app_name || r.package_name}`,
    callback_data: `unblock_confirm:${r.id}:${r.app_name || r.package_name}`,
  }]));
  keyboard.push([{ text: '❌ Cancel', callback_data: 'cancel' }]);
  return { inline_keyboard: keyboard };
}

module.exports = { deviceListKeyboard, mainMenuKeyboard, blockedAppsKeyboard };
