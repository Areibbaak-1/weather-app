/**
 * App.jsx
 * Root component. Wires together all pieces:
 * context, theme, background, particles, search,
 * current weather, chart, and forecast.
 */

import React, { useEffect } from 'react'
import { WeatherProvider, useWeatherContext } from './context/WeatherContext'
import { useWeather } from './hooks/useWeather'
import { conditionToTheme } from './utils/helpers'

import SearchBar      from './components/SearchBar'
import CurrentWeather from './components/CurrentWeather'
import WeatherChart   from './components/WeatherChart'
import Forecast       from './components/Forecast'
import ParticleLayer  from './components/ParticleLayer'

import './styles/weather.css'

// ── Inner app (needs context) ─────────────────────────────────────────────────
function WeatherApp() {
  const { isDark, toggleTheme, unit, toggleUnit } = useWeatherContext()

  const {
    current, forecast,
    loading, error,
    geoLoading, geoError,
    searchByCity, detectLocation,
  } = useWeather()

  // Derive background theme from current weather
  const bgTheme = current
    ? conditionToTheme(current.condition, current.icon)
    : 'default'

  // Apply dark-mode attribute on mount
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light')
  }, [isDark])

  return (
    <div className={`app-wrapper bg-${bgTheme}`}>
      {/* Animated background particles */}
      <ParticleLayer theme={bgTheme} />

      <div className="page-container">

        {/* ── Header ── */}
        <header className="app-header">
          <div className="app-logo">
            <span className="logo-icon">🌤️</span>
            <span className="logo-text">SkyScope</span>
          </div>

          <div className="header-controls">
            {/* °C / °F toggle */}
            <button className="ctrl-btn unit-toggle" onClick={toggleUnit} title="Toggle temperature unit">
              {unit === 'metric' ? '°C → °F' : '°F → °C'}
            </button>

            {/* Dark / Light mode */}
            <button className="ctrl-btn" onClick={toggleTheme} title="Toggle dark/light mode">
              {isDark ? (
                <>
                  <SunIcon />
                  <span>Light</span>
                </>
              ) : (
                <>
                  <MoonIcon />
                  <span>Dark</span>
                </>
              )}
            </button>
          </div>
        </header>

        {/* ── Search ── */}
        <SearchBar
          onSearch={searchByCity}
          onLocate={detectLocation}
          loading={loading}
          geoLoading={geoLoading}
          geoError={geoError}
        />

        {/* ── Error banner ── */}
        {error && (
          <div className="error-banner animate-fadeInUp">
            <span className="error-icon">⚠️</span>
            {error}
          </div>
        )}

        {/* ── Loading state ── */}
        {loading && <LoadingState />}

        {/* ── Weather content ── */}
        {!loading && current && (
          <>
            <CurrentWeather data={current} />
            {forecast?.hourly?.length > 0 && (
              <WeatherChart hourly={forecast.hourly} />
            )}
            <Forecast data={forecast} />
          </>
        )}

        {/* ── Welcome / empty state ── */}
        {!loading && !current && !error && <WelcomeState onLocate={detectLocation} />}

      </div>
    </div>
  )
}

// ── Loading skeleton ──────────────────────────────────────────────────────────
function LoadingState() {
  return (
    <div className="loading-wrapper">
      <div className="spinner-wrap">
        <div className="spinner" />
        <div className="spinner-text">Fetching weather data…</div>
      </div>
      {/* Skeleton cards */}
      <div className="skeleton skeleton-card" style={{ height: 300 }} />
      <div className="skeleton skeleton-card" style={{ height: 220 }} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12 }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="skeleton skeleton-card" style={{ height: 160 }} />
        ))}
      </div>
    </div>
  )
}

// ── Welcome empty state ───────────────────────────────────────────────────────
function WelcomeState({ onLocate }) {
  return (
    <div className="welcome-state">
      <div className="welcome-icon">🌍</div>
      <h1 className="welcome-title">What's the weather like?</h1>
      <p className="welcome-sub">
        Search for any city in the world, or let SkyScope detect your
        location automatically.
      </p>
      <button
        className="ctrl-btn"
        onClick={onLocate}
        style={{ marginTop: 24, padding: '12px 28px', fontSize: 14 }}
      >
        <LocationIcon />
        &nbsp; Use My Location
      </button>
    </div>
  )
}

// ── Inline SVG icons ──────────────────────────────────────────────────────────
function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
      <circle cx="12" cy="12" r="5"/>
      <line x1="12" y1="1" x2="12" y2="3"/>
      <line x1="12" y1="21" x2="12" y2="23"/>
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
      <line x1="1" y1="12" x2="3" y2="12"/>
      <line x1="21" y1="12" x2="23" y2="12"/>
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/>
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16 }}>
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>
  )
}

function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" style={{ width: 16, height: 16, display: 'inline' }}>
      <path d="M12 2a7 7 0 0 1 7 7c0 5.25-7 13-7 13S5 14.25 5 9a7 7 0 0 1 7-7z"/>
      <circle cx="12" cy="9" r="2.5"/>
    </svg>
  )
}

// ── Root export (wraps with context provider) ─────────────────────────────────
export default function App() {
  return (
    <WeatherProvider>
      <WeatherApp />
    </WeatherProvider>
  )
}
