function formatDuration(seconds) {
  if (!seconds || seconds === 0) return '0m';
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}
function timeSince(dateStr) {
  if (!dateStr) return 'Never';
  const mins = Math.floor((Date.now() - new Date(dateStr).getTime()) / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  return hrs < 24 ? `${hrs}h ago` : `${Math.floor(hrs / 24)}d ago`;
}
function formatStatusMessage(device) {
  const online = device.last_seen_at ? (Date.now() - new Date(device.last_seen_at).getTime()) < 300000 : false;
  return `📱 ${device.device_name} — ${device.child_name}\n\n${online ? '🟢 Online' : '🔴 Offline'} · ${timeSince(device.last_seen_at)}\n\n🔋 Battery: ${device.battery_level ?? '?'}%\n📶 Network: ${device.network_type || 'Unknown'}\n📺 Screen: ${device.screen_on ? 'ON' : 'OFF'}\n⏱ Screen time: ${formatDuration(device.screen_time_today_seconds)}\n🔄 Current app: ${device.current_app || 'None'}`;
}
function formatDailyReport(data) {
  if (!data.apps?.length) return `📊 Usage — ${data.usage_date}\n\nNo data today.`;
  const total = data.apps.reduce((s, a) => s + a.foreground_time_seconds, 0);
  const rows = data.apps.slice(0, 8).map((app, i) => `${i+1}. ${app.app_name || app.package_name} — ${formatDuration(app.foreground_time_seconds)}`).join('\n');
  return `📊 Usage — ${data.usage_date}\nTotal: ${formatDuration(total)}\n\n${rows}`;
}
function formatWeeklyReport(data) {
  if (!data.weekly_usage?.length) return '📅 Weekly Report\n\nNo data.';
  return '📅 Weekly Screen Time\n\n' + data.weekly_usage.map((d) => `📅 ${new Date(d.usage_date).toLocaleDateString('en-IN', {weekday:'short',day:'numeric',month:'short'})}: ${formatDuration(parseInt(d.total_screen_seconds))}`).join('\n');
}
module.exports = { formatDuration, timeSince, formatStatusMessage, formatDailyReport, formatWeeklyReport };
