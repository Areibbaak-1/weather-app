/**
 * useWeather.js
 * Custom hook that orchestrates weather data fetching,
 * geolocation, loading states, and error handling.
 */

import { useState, useEffect, useCallback, useRef } from 'react'
import {
  fetchCurrentWeather,
  fetchWeatherByCoords,
  fetchForecast,
  fetchForecastByCoords,
} from '../services/weatherApi'
import { useWeatherContext } from '../context/WeatherContext'

export function useWeather() {
  const { unit, addRecentCity } = useWeatherContext()

  const [current, setCurrent]       = useState(null)
  const [forecast, setForecast]     = useState(null)
  const [loading, setLoading]       = useState(false)
  const [error, setError]           = useState(null)
  const [searchCity, setSearchCity] = useState('')
  const [geoLoading, setGeoLoading] = useState(false)
  const [geoError, setGeoError]     = useState(null)

  // Keep a ref of current city name for unit re-fetch
  const activeCityRef = useRef(null)
  const activeCoordsRef = useRef(null)

  // ── Search by city name ────────────────────────────────────────────────────
  const searchByCity = useCallback(async (city) => {
    if (!city?.trim()) return
    const trimmed = city.trim()

    setLoading(true)
    setError(null)
    setCurrent(null)
    setForecast(null)

    const [weatherResult, forecastResult] = await Promise.all([
      fetchCurrentWeather(trimmed, unit),
      fetchForecast(trimmed, unit),
    ])

    setLoading(false)

    if (weatherResult.error) {
      setError(weatherResult.error)
      return
    }

    setCurrent(weatherResult.data)
    setForecast(forecastResult.data)
    activeCityRef.current = trimmed
    activeCoordsRef.current = null
    addRecentCity(weatherResult.data.city) // store canonical name
  }, [unit, addRecentCity])

  // ── Search by coordinates ─────────────────────────────────────────────────
  const searchByCoords = useCallback(async (lat, lon) => {
    setLoading(true)
    setError(null)
    setCurrent(null)
    setForecast(null)

    const [weatherResult, forecastResult] = await Promise.all([
      fetchWeatherByCoords(lat, lon, unit),
      fetchForecastByCoords(lat, lon, unit),
    ])

    setLoading(false)

    if (weatherResult.error) {
      setError(weatherResult.error)
      return
    }

    setCurrent(weatherResult.data)
    setForecast(forecastResult.data)
    activeCoordsRef.current = { lat, lon }
    activeCityRef.current = null
    addRecentCity(weatherResult.data.city)
  }, [unit, addRecentCity])

  // ── Auto-detect location ──────────────────────────────────────────────────
  const detectLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setGeoError('Geolocation is not supported by your browser.')
      return
    }
    setGeoLoading(true)
    setGeoError(null)

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGeoLoading(false)
        searchByCoords(pos.coords.latitude, pos.coords.longitude)
      },
      (err) => {
        setGeoLoading(false)
        const msgs = {
          1: 'Location permission denied. Please allow access in browser settings.',
          2: 'Location unavailable. Try searching manually.',
          3: 'Location request timed out. Try searching manually.',
        }
        setGeoError(msgs[err.code] || 'Could not get your location.')
      },
      { timeout: 10000, maximumAge: 300000 }
    )
  }, [searchByCoords])

  // ── Re-fetch when unit changes ────────────────────────────────────────────
  useEffect(() => {
    if (activeCityRef.current) {
      searchByCity(activeCityRef.current)
    } else if (activeCoordsRef.current) {
      const { lat, lon } = activeCoordsRef.current
      searchByCoords(lat, lon)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unit])

  return {
    current, forecast,
    loading, error,
    geoLoading, geoError,
    searchCity, setSearchCity,
    searchByCity, detectLocation,
  }
}
