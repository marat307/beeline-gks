// ─────────────────────────────────────────────────────────────
//  Google Apps Script для таблицы «Сайт Билайн»
//  Вставьте этот код в Расширения → Apps Script
//  Затем: Развернуть → Веб-приложение → Доступ: Все
// ─────────────────────────────────────────────────────────────

function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Убеждаемся, что заголовки есть в первой строке
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        'Дата и время',
        'Город',
        'Улица',
        'Дом / Корпус',
        'Квартира',
        'Телефон',
        'Тариф',
        'Источник',
      ]);
    }

    // Принимаем и JSON, и form-data (на всякий случай)
    let d = {};
    if (e.postData && e.postData.type === 'application/json') {
      d = JSON.parse(e.postData.contents);
    } else if (e.parameter) {
      d = e.parameter;
    }

    sheet.appendRow([
      d.timestamp || new Date().toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' }),
      d.city    || '',
      d.street  || '',
      d.house   || '',
      d.apt     || '',
      d.phone   || '',
      d.tariff  || '',
      d.source  || '',
    ]);

    // Возвращаем успех
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'error', message: err.message }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// GET — для проверки что скрипт работает
function doGet() {
  return ContentService
    .createTextOutput(JSON.stringify({ status: 'ok', message: 'bee-net script is running' }))
    .setMimeType(ContentService.MimeType.JSON);
}
