/**
 * SearchBar.jsx
 * City search input with recent cities chips and geolocation button.
 */

import React, { useState } from 'react'
import { useWeatherContext } from '../context/WeatherContext'
import '../styles/weather.css'

// SVG icons (inline to avoid icon-library dependency)
function SearchIcon() {
  return (
    <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
    </svg>
  )
}

function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
      <path d="M12 2a7 7 0 0 1 7 7c0 5.25-7 13-7 13S5 14.25 5 9a7 7 0 0 1 7-7z"/><circle cx="12" cy="9" r="2.5"/>
    </svg>
  )
}

export default function SearchBar({ onSearch, onLocate, loading, geoLoading, geoError }) {
  const [inputVal, setInputVal] = useState('')
  const { recentCities, removeRecentCity } = useWeatherContext()

  const handleSubmit = (e) => {
    e.preventDefault()
    const trimmed = inputVal.trim()
    if (trimmed) onSearch(trimmed)
  }

  const handleChipClick = (city) => {
    setInputVal(city)
    onSearch(city)
  }

  const isLoading = loading || geoLoading

  return (
    <div className="search-section">
      <form className="search-form" onSubmit={handleSubmit}>
        <div className="search-input-wrap">
          <SearchIcon />
          <input
            type="text"
            className="search-input"
            placeholder="Search any city… e.g. London, Tokyo, Karachi"
            value={inputVal}
            onChange={e => setInputVal(e.target.value)}
            disabled={isLoading}
            aria-label="City search"
            autoComplete="off"
          />
        </div>

        <button
          type="submit"
          className="search-btn"
          disabled={isLoading || !inputVal.trim()}
        >
          {loading ? 'Searching…' : 'Search'}
        </button>

        <button
          type="button"
          className="ctrl-btn"
          onClick={onLocate}
          disabled={isLoading}
          title="Use my location"
          aria-label="Detect my location"
        >
          <LocationIcon />
          <span>{geoLoading ? 'Locating…' : 'My Location'}</span>
        </button>
      </form>

      {/* Geo error */}
      {geoError && (
        <div className="error-banner geo-error">
          <span className="error-icon">📍</span>
          {geoError}
        </div>
      )}

      {/* Recent cities */}
      {recentCities.length > 0 && (
        <div className="recent-cities">
          <span className="recent-label">Recent:</span>
          {recentCities.map(city => (
            <div key={city} className="city-chip">
              <span onClick={() => handleChipClick(city)}>{city}</span>
              <button
                className="city-chip-remove"
                onClick={e => { e.stopPropagation(); removeRecentCity(city) }}
                title={`Remove ${city}`}
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
