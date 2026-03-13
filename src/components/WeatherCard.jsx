/**
 * WeatherCard.jsx
 * Reusable card for a single forecast day.
 * Used inside the Forecast component.
 */

import React from 'react'
import { useWeatherContext } from '../context/WeatherContext'
import { unitSymbol, shortDay, iconUrl, capitalise } from '../utils/helpers'
import '../styles/weather.css'

export default function WeatherCard({ day, index }) {
  const { unit } = useWeatherContext()
  const sym = unitSymbol(unit)

  return (
    <div
      className={`forecast-card animate-fadeInUp`}
      style={{ animationDelay: `${0.2 + index * 0.05}s` }}
    >
      {/* Day name */}
      <div className="fc-day">{shortDay(day.date)}</div>

      {/* Weather icon */}
      <img
        src={iconUrl(day.icon, '2x')}
        alt={day.description}
        className="fc-icon"
      />

      {/* Short description */}
      <div className="fc-desc">{capitalise(day.description)}</div>

      {/* High / low temps */}
      <div className="fc-temps">
        <span className="fc-max">{day.tempMax}{sym}</span>
        <span className="fc-min">{day.tempMin}{sym}</span>
      </div>

      {/* Precipitation chance */}
      {day.pop > 0 && (
        <div className="fc-pop">
          <span>💧</span>
          <span>{day.pop}%</span>
        </div>
      )}
    </div>
  )
}
