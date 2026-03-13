/**
 * helpers.js — Utility / formatting helpers
 */

// ── Temperature ─────────────────────────────────────────────────────────────
export const unitSymbol = (unit) => unit === 'metric' ? '°C' : '°F'
export const unitLabel  = (unit) => unit === 'metric' ? 'Celsius' : 'Fahrenheit'

// ── Wind ─────────────────────────────────────────────────────────────────────
export function formatWindSpeed(speed, unit) {
  return unit === 'metric'
    ? `${speed} m/s`
    : `${speed} mph`
}

export function windDirection(deg) {
  const dirs = ['N','NE','E','SE','S','SW','W','NW']
  return dirs[Math.round(deg / 45) % 8]
}

// ── Date / Time ───────────────────────────────────────────────────────────────
export function formatDate(dateStr) {
  // dateStr = 'YYYY-MM-DD'
  return new Date(dateStr + 'T12:00:00').toLocaleDateString('en-US', {
    weekday: 'short', month: 'short', day: 'numeric',
  })
}

export function formatTime(unixTs) {
  return new Date(unixTs * 1000).toLocaleTimeString('en-US', {
    hour: '2-digit', minute: '2-digit', hour12: true,
  })
}

export function formatHour(unixTs) {
  return new Date(unixTs * 1000).toLocaleTimeString('en-US', {
    hour: 'numeric', hour12: true,
  })
}

export function dayOfWeek(dateStr) {
  const d = new Date(dateStr + 'T12:00:00')
  const days = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday']
  return days[d.getDay()]
}

export function shortDay(dateStr) {
  return new Date(dateStr + 'T12:00:00').toLocaleDateString('en-US', { weekday: 'short' })
}

// ── Weather condition → theme ─────────────────────────────────────────────────
/**
 * Returns a theme key used to drive dynamic backgrounds and accent colours.
 * Keys: 'sunny' | 'cloudy' | 'rainy' | 'stormy' | 'snowy' | 'foggy' | 'night'
 */
export function conditionToTheme(condition, icon) {
  const isNight = icon && icon.endsWith('n')
  if (isNight) return 'night'

  const map = {
    Clear:        'sunny',
    Clouds:       'cloudy',
    Rain:         'rainy',
    Drizzle:      'rainy',
    Thunderstorm: 'stormy',
    Snow:         'snowy',
    Mist:         'foggy',
    Smoke:        'foggy',
    Haze:         'foggy',
    Dust:         'foggy',
    Fog:          'foggy',
    Sand:         'foggy',
    Ash:          'foggy',
    Squall:       'stormy',
    Tornado:      'stormy',
  }
  return map[condition] || 'sunny'
}

// ── Icon URL ──────────────────────────────────────────────────────────────────
export function iconUrl(icon, size = '2x') {
  return `https://openweathermap.org/img/wn/${icon}@${size}.png`
}

// ── Humidity comfort ──────────────────────────────────────────────────────────
export function humidityLabel(h) {
  if (h < 30) return 'Dry'
  if (h < 60) return 'Comfortable'
  if (h < 80) return 'Humid'
  return 'Very Humid'
}

// ── UV / Visibility ───────────────────────────────────────────────────────────
export function visibilityLabel(km) {
  if (!km) return '—'
  if (km >= 10) return 'Excellent'
  if (km >= 5)  return 'Good'
  if (km >= 2)  return 'Moderate'
  return 'Poor'
}

// ── Capitalise first letter ───────────────────────────────────────────────────
export function capitalise(str) {
  return str.charAt(0).toUpperCase() + str.slice(1)
}
