/**
 * CurrentWeather.jsx
 * Displays the main weather card: temperature, condition,
 * stats grid (humidity, wind, feels like, visibility, pressure),
 * and sunrise/sunset times.
 */

import React, { useMemo } from 'react'
import { useWeatherContext } from '../context/WeatherContext'
import {
  unitSymbol, formatTime, formatWindSpeed,
  windDirection, humidityLabel, visibilityLabel,
  capitalise, iconUrl,
} from '../utils/helpers'
import '../styles/weather.css'

export default function CurrentWeather({ data }) {
  const { unit } = useWeatherContext()
  const sym = unitSymbol(unit)

  // Build current date/time string
  const now = useMemo(() => {
    return new Date().toLocaleDateString('en-US', {
      weekday: 'long', month: 'long', day: 'numeric',
    })
  }, [])

  const stats = [
    {
      icon: '💧',
      label: 'Humidity',
      value: `${data.humidity}%`,
      sub: humidityLabel(data.humidity),
    },
    {
      icon: '💨',
      label: 'Wind',
      value: formatWindSpeed(data.windSpeed, unit),
      sub: windDirection(data.windDeg),
    },
    {
      icon: '🌡️',
      label: 'Feels Like',
      value: `${data.feelsLike}${sym}`,
      sub: data.feelsLike < data.temp ? 'Colder than actual' : 'Warmer than actual',
    },
    {
      icon: '👁️',
      label: 'Visibility',
      value: data.visibility ? `${data.visibility} km` : '—',
      sub: visibilityLabel(data.visibility),
    },
    {
      icon: '🔽',
      label: 'Pressure',
      value: `${data.pressure} hPa`,
      sub: data.pressure > 1013 ? 'High pressure' : 'Low pressure',
    },
    {
      icon: '🌡️',
      label: 'Min / Max',
      value: `${data.tempMin}° / ${data.tempMax}°`,
      sub: 'Today\'s range',
    },
  ]

  return (
    <div className="current-weather">
      {/* Top row: location + date */}
      <div className="cw-top">
        <div>
          <div className="cw-location">
            <span className="cw-pin-icon">📍</span>
            <div>
              <div className="cw-city">{data.city}</div>
              <div className="cw-country">{data.country}</div>
            </div>
          </div>
        </div>
        <div className="cw-datetime">
          <div>{now}</div>
          <div style={{ marginTop: 2, opacity: 0.7, fontSize: 12 }}>
            Updated just now
          </div>
        </div>
      </div>

      {/* Main temp + icon */}
      <div className="cw-main">
        <div className="cw-icon-wrap">
          <img
            src={iconUrl(data.icon, '4x')}
            alt={data.description}
            className="cw-icon"
          />
        </div>

        <div className="cw-temps">
          <div className="cw-temp">
            {data.temp}
            <span className="cw-unit">{sym}</span>
          </div>
          <div className="cw-description">{capitalise(data.description)}</div>
          <div className="cw-minmax">
            H: {data.tempMax}{sym} &nbsp;/&nbsp; L: {data.tempMin}{sym}
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <div className="cw-stats">
        {stats.map((s, i) => (
          <div className={`stat-card animate-fadeInUp stagger-${i + 1}`} key={s.label}>
            <div className="stat-icon-row">
              <span className="stat-icon">{s.icon}</span>
              <span className="stat-label">{s.label}</span>
            </div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-sub">{s.sub}</div>
          </div>
        ))}
      </div>

      {/* Sunrise / Sunset */}
      <div className="sun-row">
        <div className="sun-item">
          <span className="sun-icon">🌅</span>
          <div>
            <div className="sun-label">Sunrise</div>
            <div className="sun-time">{formatTime(data.sunrise)}</div>
          </div>
        </div>
        <div className="sun-item">
          <span className="sun-icon">🌇</span>
          <div>
            <div className="sun-label">Sunset</div>
            <div className="sun-time">{formatTime(data.sunset)}</div>
          </div>
        </div>
      </div>
    </div>
  )
}
