// Vercel Serverless Function — проксирует запросы к Dadata
// Браузер → /api/dadata → этот файл → Dadata API
// Так CORS не блокирует запрос, токен не виден в браузере

export default async function handler(req, res) {
  // Разрешаем CORS для нашего домена
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(200).end()
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const token = process.env.DADATA_TOKEN
  if (!token) {
    return res.status(500).json({ error: 'DADATA_TOKEN not configured' })
  }

  try {
    const { query, count = 6 } = req.body

    const response = await fetch(
      'https://suggestions.dadata.ru/suggestions/api/4_1/rs/suggest/address',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Token ${token}`,
          'X-Secret': process.env.DADATA_SECRET || '',
        },
        body: JSON.stringify({
          query,
          count,
          locations: [
            { region: 'Москва' },
            { region: 'Московская область' },
          ],
          restrict_value: false,
        }),
      }
    )

    if (!response.ok) {
      return res.status(response.status).json({ error: 'Dadata error' })
    }

    const data = await response.json()
    return res.status(200).json(data)
  } catch (err) {
    console.error('Dadata proxy error:', err)
    return res.status(500).json({ error: 'Internal error' })
  }
}
