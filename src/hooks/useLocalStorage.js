import { useState, useEffect } from 'react'

export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      const storedValue = localStorage.getItem(key)

      return storedValue !== null
        ? JSON.parse(storedValue) ?? initial
        : initial
    } catch {
      return initial
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.warn('Unable to save data to localStorage:', error)
    }
  }, [key, value])

  return [value, setValue]
}
