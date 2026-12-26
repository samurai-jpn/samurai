// Botga kelgan fikrlarni sizning Telegramingizga yo'naltiradi (har 1 daqiqada).
// Token kodga YOZILMAYDI: Project Settings -> Script properties ga TOKEN va CHAT_ID qo'shing.
const P = PropertiesService.getScriptProperties();

function api(method, data) {
  const r = UrlFetchApp.fetch('https://api.telegram.org/bot' + P.getProperty('TOKEN') + '/' + method,
    { method: 'post', contentType: 'application/json', payload: JSON.stringify(data || {}), muteHttpExceptions: true });
  return JSON.parse(r.getContentText());
}

// 1) Avval botga /start yozing, keyin shuni ishga tushiring. Log'dagi raqam - CHAT_ID.
function chatIdTop() {
  api('getUpdates').result.forEach(u => u.message && Logger.log(u.message.chat.id + ' - ' + u.message.chat.first_name));
}

// 2) CHAT_ID ni qo'shgach, shuni BIR MARTA ishga tushiring.
function yoqish() {
  ScriptApp.getProjectTriggers().forEach(t => ScriptApp.deleteTrigger(t));
  ScriptApp.newTrigger('yetkazish').timeBased().everyMinutes(1).create();
}

function yetkazish() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(0)) return;
  const res = api('getUpdates', { offset: Number(P.getProperty('OFFSET')) || 0 });
  if (!res.ok) { Logger.log(res.description); return; }
  res.result.forEach(u => {
    const m = u.message;
    if (m && m.text !== '/start') api('forwardMessage', { chat_id: P.getProperty('CHAT_ID'), from_chat_id: m.chat.id, message_id: m.message_id });
    P.setProperty('OFFSET', String(u.update_id + 1));
  });
}
