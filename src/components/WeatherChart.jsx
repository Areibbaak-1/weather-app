/**
 * WeatherChart.jsx
 * Interactive chart showing 24-hour temperature, humidity,
 * and wind speed using Recharts. Tabs to switch metric.
 */

import React, { useState, useMemo } from 'react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, BarChart, Bar, Legend,
} from 'recharts'
import { useWeatherContext } from '../context/WeatherContext'
import { formatHour, unitSymbol } from '../utils/helpers'
import '../styles/weather.css'

const TABS = [
  { key: 'temp',     label: '🌡️ Temperature',  color: '#fbbf24' },
  { key: 'humidity', label: '💧 Humidity',      color: '#60a5fa' },
  { key: 'wind',     label: '💨 Wind Speed',    color: '#34d399' },
  { key: 'pop',      label: '🌧️ Precipitation', color: '#a78bfa' },
]

// Custom Tooltip content
function CustomTooltip({ active, payload, label, unit, activeTab }) {
  if (!active || !payload?.length) return null
  const val = payload[0]?.value
  const sym = unitSymbol(unit)
  const suffixes = { temp: sym, humidity: '%', wind: unit === 'metric' ? ' m/s' : ' mph', pop: '%' }

  return (
    <div style={{
      background: 'rgba(10,15,40,0.9)',
      border: '1px solid rgba(255,255,255,0.2)',
      borderRadius: 12,
      padding: '10px 16px',
      backdropFilter: 'blur(12px)',
    }}>
      <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 12, marginBottom: 4 }}>{label}</p>
      <p style={{ color: '#fff', fontWeight: 700, fontSize: 16, fontFamily: 'Syne, sans-serif' }}>
        {val}{suffixes[activeTab]}
      </p>
    </div>
  )
}

export default function WeatherChart({ hourly }) {
  const { unit } = useWeatherContext()
  const [activeTab, setActiveTab] = useState('temp')
  const sym = unitSymbol(unit)

  // Transform raw hourly to chart-friendly format
  const chartData = useMemo(() => {
    return (hourly || []).map(h => ({
      time:     formatHour(h.dt),
      temp:     h.temp,
      humidity: h.humidity,
      wind:     h.windSpeed,
      pop:      h.pop,
    }))
  }, [hourly])

  const tab = TABS.find(t => t.key === activeTab)
  const yLabel = { temp: sym, humidity: '%', wind: unit === 'metric' ? 'm/s' : 'mph', pop: '%' }

  return (
    <div className="chart-section">
      <div className="section-title">
        <span>📈</span> 24-Hour Outlook
      </div>

      {/* Tabs */}
      <div className="chart-tab-row">
        {TABS.map(t => (
          <button
            key={t.key}
            className={`chart-tab ${activeTab === t.key ? 'active' : ''}`}
            onClick={() => setActiveTab(t.key)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={200}>
        {activeTab === 'pop' ? (
          // Bar chart for precipitation
          <BarChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="time" tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 11 }} />
            <YAxis tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 11 }} unit="%" />
            <Tooltip content={<CustomTooltip unit={unit} activeTab={activeTab} />} />
            <Bar dataKey="pop" fill={tab.color} radius={[6, 6, 0, 0]} maxBarSize={32} opacity={0.85} />
          </BarChart>
        ) : (
          // Area chart for others
          <AreaChart data={chartData} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id={`grad-${activeTab}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor={tab.color} stopOpacity={0.5} />
                <stop offset="95%" stopColor={tab.color} stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="time" tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 11 }} />
            <YAxis
              tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 11 }}
              unit={yLabel[activeTab]}
            />
            <Tooltip content={<CustomTooltip unit={unit} activeTab={activeTab} />} />
            <Area
              type="monotone"
              dataKey={activeTab}
              stroke={tab.color}
              strokeWidth={2.5}
              fill={`url(#grad-${activeTab})`}
              dot={{ fill: tab.color, r: 4, strokeWidth: 0 }}
              activeDot={{ r: 6, strokeWidth: 0 }}
            />
          </AreaChart>
        )}
      </ResponsiveContainer>
    </div>
  )
}
