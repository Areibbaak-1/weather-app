import React, { createContext, useContext, useState, useEffect } from 'react'

const WeatherContext = createContext(null)

export function WeatherProvider({ children }) {
  // ── Theme ──────────────────────────────────────────────────────
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('skyscope-theme')
    return saved ? saved === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  // ── Temperature unit ──────────────────────────────────────────
  const [unit, setUnit] = useState(() => localStorage.getItem('skyscope-unit') || 'metric') // metric=°C, imperial=°F

  // ── Recent cities ─────────────────────────────────────────────
  const [recentCities, setRecentCities] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('skyscope-cities') || '[]')
    } catch {
      return []
    }
  })

  // Persist preferences
  useEffect(() => {
    localStorage.setItem('skyscope-theme', isDark ? 'dark' : 'light')
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light')
  }, [isDark])

  useEffect(() => {
    localStorage.setItem('skyscope-unit', unit)
  }, [unit])

  useEffect(() => {
    localStorage.setItem('skyscope-cities', JSON.stringify(recentCities))
  }, [recentCities])

  // Add a city to recent list (max 6, no duplicates)
  const addRecentCity = (city) => {
    setRecentCities(prev => {
      const filtered = prev.filter(c => c.toLowerCase() !== city.toLowerCase())
      return [city, ...filtered].slice(0, 6)
    })
  }

  const removeRecentCity = (city) => {
    setRecentCities(prev => prev.filter(c => c !== city))
  }

  const toggleUnit = () => setUnit(u => u === 'metric' ? 'imperial' : 'metric')
  const toggleTheme = () => setIsDark(d => !d)

  return (
    <WeatherContext.Provider value={{
      isDark, toggleTheme,
      unit, toggleUnit,
      recentCities, addRecentCity, removeRecentCity,
    }}>
      {children}
    </WeatherContext.Provider>
  )
}

export function useWeatherContext() {
  const ctx = useContext(WeatherContext)
  if (!ctx) throw new Error('useWeatherContext must be used inside WeatherProvider')
  return ctx
}
