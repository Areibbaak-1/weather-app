/**
 * ParticleLayer.jsx
 * Renders animated background particles matching the weather:
 * rain drops, snowflakes, stars (night), sun glow, cloud shapes.
 */

import React, { useMemo } from 'react'
import '../styles/weather.css'

function RainLayer() {
  const drops = useMemo(() => Array.from({ length: 40 }, (_, i) => ({
    id: i,
    left:     `${Math.random() * 100}%`,
    height:   `${12 + Math.random() * 20}px`,
    delay:    `${Math.random() * 3}s`,
    duration: `${0.6 + Math.random() * 0.8}s`,
    opacity:  0.4 + Math.random() * 0.4,
  })), [])

  return (
    <>
      {drops.map(d => (
        <div
          key={d.id}
          className="rain-drop"
          style={{
            left: d.left,
            height: d.height,
            animationDelay: d.delay,
            animationDuration: d.duration,
            opacity: d.opacity,
          }}
        />
      ))}
    </>
  )
}

function SnowLayer() {
  const flakes = useMemo(() => Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left:     `${Math.random() * 100}%`,
    delay:    `${Math.random() * 5}s`,
    duration: `${4 + Math.random() * 4}s`,
    size:     `${10 + Math.random() * 8}px`,
  })), [])

  return (
    <>
      {flakes.map(f => (
        <div
          key={f.id}
          className="snow-flake"
          style={{
            left: f.left,
            fontSize: f.size,
            animationDelay: f.delay,
            animationDuration: f.duration,
          }}
        >
          ❄
        </div>
      ))}
    </>
  )
}

function StarLayer() {
  const stars = useMemo(() => Array.from({ length: 60 }, (_, i) => ({
    id: i,
    left:  `${Math.random() * 100}%`,
    top:   `${Math.random() * 70}%`,
    delay: `${Math.random() * 3}s`,
    duration: `${1.5 + Math.random() * 2}s`,
    size: Math.random() > 0.8 ? 3 : 2,
  })), [])

  return (
    <>
      {stars.map(s => (
        <div
          key={s.id}
          className="star-dot"
          style={{
            left: s.left,
            top: s.top,
            width: s.size, height: s.size,
            animationDelay: s.delay,
            animationDuration: s.duration,
          }}
        />
      ))}
    </>
  )
}

function CloudLayer() {
  const clouds = useMemo(() => Array.from({ length: 5 }, (_, i) => ({
    id: i,
    width:  `${100 + Math.random() * 150}px`,
    height: `${60 + Math.random() * 80}px`,
    top:    `${5 + Math.random() * 40}%`,
    left:   `${i * 20 + Math.random() * 10}%`,
    delay:  `${i * 1.5}s`,
    duration: `${6 + Math.random() * 6}s`,
  })), [])

  return (
    <>
      {clouds.map(c => (
        <div
          key={c.id}
          className="cloud-shape"
          style={{
            width: c.width, height: c.height,
            top: c.top, left: c.left,
            animationDelay: c.delay,
            animationDuration: c.duration,
          }}
        />
      ))}
    </>
  )
}

export default function ParticleLayer({ theme }) {
  return (
    <div className="particle-layer">
      {(theme === 'rainy' || theme === 'stormy') && <RainLayer />}
      {theme === 'snowy'  && <SnowLayer />}
      {theme === 'night'  && <StarLayer />}
      {theme === 'cloudy' && <CloudLayer />}
      {theme === 'sunny'  && <div className="sun-glow" />}
    </div>
  )
}
