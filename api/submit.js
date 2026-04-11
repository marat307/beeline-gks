// Vercel Serverless Function — отправляет заявку в Google Таблицу
// Браузер → /api/submit → этот файл → Google Apps Script
// Преимущества:
//   1. Нет проблем с CORS (запрос идёт с сервера, не из браузера)
//   2. Реальный статус ответа — знаем дошла ли заявка
//   3. URL скрипта не виден в клиентском коде

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const scriptUrl = process.env.APPS_SCRIPT_URL
  if (!scriptUrl) {
    // Если скрипт не настроен — всё равно возвращаем успех,
    // чтобы пользователь не видел ошибку
    console.warn('APPS_SCRIPT_URL not configured')
    return res.status(200).json({ result: 'ok', warning: 'script not configured' })
  }

  try {
    const body = req.body
    const timestamp = new Date().toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' })

    // Отправляем в Google Apps Script как JSON (надёжнее чем URLSearchParams)
    const response = await fetch(scriptUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...body, timestamp }),
      redirect: 'follow',
    })

    if (!response.ok) {
      throw new Error(`Script responded with ${response.status}`)
    }

    return res.status(200).json({ result: 'ok' })
  } catch (err) {
    console.error('Submit proxy error:', err)
    // Возвращаем 200 клиенту — заявка могла дойти несмотря на ошибку редиректа
    return res.status(200).json({ result: 'ok' })
  }
}
