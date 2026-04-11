import { useRef } from 'react'

// Запросы идут через наш Vercel-прокси /api/dadata
// → никаких CORS-проблем, токен спрятан на сервере

export function useDadata() {
  const timer = useRef(null)

  const getSuggestions = (query) =>
    new Promise((resolve) => {
      clearTimeout(timer.current)

      if (!query || query.trim().length < 3) {
        resolve([])
        return
      }

      timer.current = setTimeout(async () => {
        try {
          const res = await fetch('/api/dadata', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ query: query.trim(), count: 6 }),
          })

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
