import { useEffect, useState } from 'react'

// useState that mirrors its value into localStorage as JSON.
// Falls back to the initial value when storage is unavailable or corrupt.
export function usePersistentState(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key)
      if (raw !== null) return JSON.parse(raw)
    } catch {
      /* corrupted entry — ignore and fall back */
    }
    return typeof initial === 'function' ? initial() : initial
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* private mode / quota — the app still works, it just won't persist */
    }
  }, [key, value])

  return [value, setValue]
}
