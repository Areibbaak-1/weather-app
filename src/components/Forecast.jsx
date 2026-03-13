/**
 * Forecast.jsx
 * Renders the 5-day forecast section using WeatherCard.
 */

import React from 'react'
import WeatherCard from './WeatherCard'
import '../styles/weather.css'

export default function Forecast({ data }) {
  if (!data?.days?.length) return null

  return (
    <div className="forecast-section">
      <div className="section-title" style={{ color: 'rgba(255,255,255,0.9)', marginBottom: 14 }}>
        <span>📅</span> 5-Day Forecast
      </div>
      <div className="forecast-grid">
        {data.days.map((day, i) => (
          <WeatherCard key={day.date} day={day} index={i} />
        ))}
      </div>
    </div>
  )
}
