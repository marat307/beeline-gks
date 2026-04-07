import { useRef } from 'react'

// Получите токен бесплатно на dadata.ru
// После регистрации: Настройки → API-ключи → Токен для подсказок
const DADATA_TOKEN = import.meta.env.VITE_DADATA_TOKEN || ''

export function useDadata() {
  const timer = useRef(null)

  const getSuggestions = (query) =>
    new Promise((resolve) => {
      clearTimeout(timer.current)
      if (!query || query.length < 3 || !DADATA_TOKEN) {
        resolve([])
        return
      }
      timer.current = setTimeout(async () => {
        try {
          const res = await fetch(
            'https://suggestions.dadata.ru/suggestions/api/4_1/rs/suggest/address',
            {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Token ${DADATA_TOKEN}`,
              },
              body: JSON.stringify({
                query,
                count: 6,
                locations: [
                  { region: 'Москва' },
                  { region: 'Московская область' },
                ],
              }),
            }
          )
          if (!res.ok) { resolve([]); return }
          const data = await res.json()
          resolve((data.suggestions || []).map((s) => s.value))
        } catch {
          resolve([])
        }
      }, 350)
    })

  return { getSuggestions }
}
