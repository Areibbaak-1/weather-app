/**
 * weatherApi.js
 * Centralised OpenWeatherMap API service.
 * All fetch calls, error normalisation, and response shaping live here.
 */

import axios from 'axios'

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.openweathermap.org/data/2.5'

// ── Axios instance ──────────────────────────────────────────────────────────
const api = axios.create({
  baseURL: BASE_URL,
  params: { appid: API_KEY },
  timeout: 10000,
})

// ── Error normaliser ────────────────────────────────────────────────────────
function normaliseError(err) {
  if (err.response) {
    const { status, data } = err.response
    if (status === 401) return 'Invalid API key. Check your .env file.'
    if (status === 404) return 'City not found. Please check the spelling.'
    if (status === 429) return 'API rate limit reached. Please wait a moment.'
    return data?.message || 'Something went wrong with the weather API.'
  }
  if (err.request) return 'Network error. Check your internet connection.'
  return err.message || 'An unexpected error occurred.'
}

// ── Current weather by city name ─────────────────────────────────────────────
export async function fetchCurrentWeather(city, unit = 'metric') {
  try {
    const { data } = await api.get('/weather', {
      params: { q: city, units: unit },
    })
    return { data: shapeCurrentWeather(data), error: null }
  } catch (err) {
    return { data: null, error: normaliseError(err) }
  }
}

// ── Current weather by coordinates ──────────────────────────────────────────
export async function fetchWeatherByCoords(lat, lon, unit = 'metric') {
  try {
    const { data } = await api.get('/weather', {
      params: { lat, lon, units: unit },
    })
    return { data: shapeCurrentWeather(data), error: null }
  } catch (err) {
    return { data: null, error: normaliseError(err) }
  }
}

// ── 5-day / 3-hour forecast ──────────────────────────────────────────────────
export async function fetchForecast(city, unit = 'metric') {
  try {
    const { data } = await api.get('/forecast', {
      params: { q: city, units: unit, cnt: 40 },
    })
    return { data: shapeForecast(data), error: null }
  } catch (err) {
    return { data: null, error: normaliseError(err) }
  }
}

// ── Forecast by coordinates ──────────────────────────────────────────────────
export async function fetchForecastByCoords(lat, lon, unit = 'metric') {
  try {
    const { data } = await api.get('/forecast', {
      params: { lat, lon, units: unit, cnt: 40 },
    })
    return { data: shapeForecast(data), error: null }
  } catch (err) {
    return { data: null, error: normaliseError(err) }
  }
}

// ── Shape helpers ─────────────────────────────────────────────────────────────

function shapeCurrentWeather(d) {
  return {
    city:        d.name,
    country:     d.sys.country,
    lat:         d.coord.lat,
    lon:         d.coord.lon,
    temp:        Math.round(d.main.temp),
    feelsLike:   Math.round(d.main.feels_like),
    tempMin:     Math.round(d.main.temp_min),
    tempMax:     Math.round(d.main.temp_max),
    humidity:    d.main.humidity,
    pressure:    d.main.pressure,
    windSpeed:   d.wind.speed,
    windDeg:     d.wind.deg,
    visibility:  d.visibility ? Math.round(d.visibility / 1000) : null, // km
    description: d.weather[0].description,
    condition:   d.weather[0].main,          // Clear, Clouds, Rain…
    icon:        d.weather[0].icon,
    sunrise:     d.sys.sunrise,
    sunset:      d.sys.sunset,
    timestamp:   d.dt,
    timezone:    d.timezone,
  }
}

function shapeForecast(d) {
  // Group by calendar day (using UTC date from timestamp + timezone offset)
  const byDay = {}
  const tzOffset = d.city.timezone // seconds

  d.list.forEach(item => {
    const localDate = new Date((item.dt + tzOffset) * 1000)
    const day = localDate.toISOString().slice(0, 10) // YYYY-MM-DD
    if (!byDay[day]) byDay[day] = []
    byDay[day].push({
      dt:        item.dt,
      temp:      Math.round(item.main.temp),
      feelsLike: Math.round(item.main.feels_like),
      tempMin:   Math.round(item.main.temp_min),
      tempMax:   Math.round(item.main.temp_max),
      humidity:  item.main.humidity,
      windSpeed: item.wind.speed,
      condition: item.weather[0].main,
      description: item.weather[0].description,
      icon:      item.weather[0].icon,
      pop:       Math.round((item.pop || 0) * 100), // precipitation %
    })
  })

  // Produce one summary entry per day (skip today — index 0)
  const days = Object.entries(byDay).slice(1, 6).map(([date, items]) => {
    const temps  = items.map(i => i.temp)
    const midday = items.find(i => {
      const h = new Date(i.dt * 1000).getUTCHours()
      return h >= 11 && h <= 14
    }) || items[Math.floor(items.length / 2)]

    return {
      date,
      tempMin:   Math.min(...items.map(i => i.tempMin)),
      tempMax:   Math.max(...items.map(i => i.tempMax)),
      avgTemp:   Math.round(temps.reduce((a, b) => a + b, 0) / temps.length),
      humidity:  Math.round(items.reduce((a, b) => a + b.humidity, 0) / items.length),
      windSpeed: Math.round(items.reduce((a, b) => a + b.windSpeed, 0) / items.length),
      condition: midday.condition,
      description: midday.description,
      icon:      midday.icon,
      pop:       Math.max(...items.map(i => i.pop)),
      hourly:    items, // full hourly data for chart
    }
  })

  // Also return a flat hourly array for the 24-hour chart (first 8 slots = 24h)
  const hourly = d.list.slice(0, 8).map(item => ({
    dt:        item.dt,
    temp:      Math.round(item.main.temp),
    humidity:  item.main.humidity,
    windSpeed: item.wind.speed,
    condition: item.weather[0].main,
    icon:      item.weather[0].icon,
    pop:       Math.round((item.pop || 0) * 100),
  }))

  return { days, hourly, city: d.city.name, country: d.city.country }
}
