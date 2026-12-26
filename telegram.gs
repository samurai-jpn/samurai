// Samurai ilovasidan kelgan fikrlarni Telegramingizga yuboradi.
// Token kodga YOZILMAYDI: Project Settings -> Script properties ga TOKEN va CHAT_ID qo'shing.
const P = PropertiesService.getScriptProperties();

function api(method, data) {
  const r = UrlFetchApp.fetch('https://api.telegram.org/bot' + P.getProperty('TOKEN') + '/' + method,
    { method: 'post', contentType: 'application/json', payload: JSON.stringify(data || {}) });
  return JSON.parse(r.getContentText());
}

// 1 marta ishga tushiring (avval botga /start yozing). Log'da CHAT_ID chiqadi.
function chatIdTop() {
  api('getUpdates').result.forEach(u => u.message && Logger.log(u.message.chat.id + ' - ' + u.message.chat.first_name));
}

function doPost(e) {
  const text = String(JSON.parse(e.postData.contents).text || '').slice(0, 1500);
  if (text) api('sendMessage', { chat_id: P.getProperty('CHAT_ID'), text: text });
  return ContentService.createTextOutput('ok');
}
