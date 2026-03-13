# 🌤️ SkyScope — Advanced Weather Forecast App

A production-ready, full-featured weather app built with **React 18 + Vite**, featuring real-time weather data, dynamic animated backgrounds, interactive charts, dark/light mode, and much more.

---

## 🚀 Tech Stack

| Layer        | Technology                        |
|--------------|-----------------------------------|
| Framework    | React 18 (functional components)  |
| Build Tool   | Vite 5                            |
| State        | React Context + Hooks             |
| HTTP Client  | Axios                             |
| Charts       | Recharts                          |
| API          | OpenWeatherMap (free tier)        |
| Styling      | Pure CSS (CSS variables + modules)|
| Fonts        | Syne (display) + DM Sans (body)   |

---

## ✨ Features

- 🔍 **Search by city** — instant weather lookup
- 📍 **Geolocation** — auto-detect your current location
- 🌡️ **Current weather** — temp, feels like, humidity, wind, pressure, visibility
- 📅 **5-day forecast** — daily high/low, precipitation chance, icons
- 📈 **24-hour chart** — temperature, humidity, wind, precipitation tabs (Recharts)
- 🌦️ **Dynamic backgrounds** — sunny, cloudy, rainy, stormy, snowy, foggy, night
- ✨ **Animated particles** — rain drops, snowflakes, stars, sun glow
- 🌗 **Dark / Light mode** — persisted in localStorage
- °C / °F **unit toggle** — persisted, auto-refetches data
- 🕐 **Recent searches** — up to 6 cities, removable chips
- ⚠️ **Full error handling** — invalid city, API errors, network issues, rate limits
- 💀 **Loading skeletons** — smooth shimmer while fetching
- 📱 **Fully responsive** — mobile, tablet, desktop

---

## 📂 Project Structure

```
weather-app/
├── index.html
├── vite.config.js
├── package.json
├── .env                    ← Your API key goes here
├── .env.example
└── src/
    ├── main.jsx            ← Entry point
    ├── App.jsx             ← Root component + layout
    ├── context/
    │   └── WeatherContext.jsx   ← Global state (theme, unit, recent cities)
    ├── hooks/
    │   └── useWeather.js        ← Data fetching, geo, unit sync
    ├── services/
    │   └── weatherApi.js        ← All API calls, shaping, error handling
    ├── components/
    │   ├── SearchBar.jsx        ← Search input + recent chips + geo button
    │   ├── CurrentWeather.jsx   ← Main weather card
    │   ├── WeatherChart.jsx     ← Recharts 24-hour chart
    │   ├── Forecast.jsx         ← 5-day forecast grid
    │   ├── WeatherCard.jsx      ← Single forecast day card
    │   └── ParticleLayer.jsx    ← Animated background particles
    ├── utils/
    │   └── helpers.js           ← Format helpers (temp, wind, date, etc.)
    └── styles/
        ├── globals.css          ← Variables, reset, keyframes, backgrounds
        └── weather.css          ← All component styles
```

---

## ⚙️ Setup & Installation

### Step 1 — Get a Free API Key

1. Go to [https://openweathermap.org/](https://openweathermap.org/)
2. Click **Sign Up** (free account)
3. After login, go to **API Keys** tab in your dashboard
4. Copy your default API key (or create a new one)
5. ⏳ **Note:** New API keys take **10–30 minutes** to activate

### Step 2 — Clone / Download the Project

```bash
# If using git
git clone <your-repo-url>
cd weather-app

# Or just navigate to the project folder
cd weather-app
```

### Step 3 — Configure Environment Variables

```bash
# Copy the example file
cp .env.example .env
```

Open `.env` and replace `YOUR_API_KEY_HERE` with your actual key:

```env
VITE_OPENWEATHER_API_KEY=abc123yourapikeyhere
VITE_API_BASE_URL=https://api.openweathermap.org/data/2.5
```

> ⚠️ **Important:** Never commit your `.env` file to git. Add it to `.gitignore`.

### Step 4 — Install Dependencies

```bash
npm install
```

### Step 5 — Run Development Server

```bash
npm run dev
```

Open your browser at: **http://localhost:5173**

---

## 🏗️ Build for Production

```bash
# Build optimised production bundle
npm run build

# Preview the production build locally
npm run preview
```

The built files will be in the `dist/` folder — ready to deploy to Vercel, Netlify, or any static host.

---

## 🌐 Deploy to Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

Set the environment variable `VITE_OPENWEATHER_API_KEY` in your Vercel project settings.

---

## 🔑 Environment Variables Reference

| Variable                   | Required | Description                        |
|----------------------------|----------|------------------------------------|
| `VITE_OPENWEATHER_API_KEY` | ✅ Yes   | Your OpenWeatherMap API key        |
| `VITE_API_BASE_URL`        | ✅ Yes   | Base URL (don't change this)       |

> **Vite note:** All env vars must be prefixed with `VITE_` to be accessible in browser code.

---

## 📡 API Endpoints Used

| Endpoint           | Purpose                    |
|--------------------|----------------------------|
| `/weather`         | Current weather by city    |
| `/weather?lat&lon` | Current weather by coords  |
| `/forecast`        | 5-day/3-hour forecast      |

All from **OpenWeatherMap Free Tier** — 60 calls/min, 1,000,000 calls/month.

---

## 🎨 Background Themes

| Condition     | Background                         | Particles     |
|---------------|------------------------------------|---------------|
| Clear (day)   | Warm golden gradient               | Sun glow      |
| Clouds        | Cool blue-grey gradient            | Drifting clouds|
| Rain/Drizzle  | Deep blue gradient                 | Rain drops    |
| Thunderstorm  | Dark navy gradient                 | Rain drops    |
| Snow          | Icy pale blue gradient             | Snowflakes    |
| Fog/Mist/Haze | Muted grey gradient                | None          |
| Night         | Deep navy-black gradient           | Twinkling stars|

---

## 🛠️ Common Issues

**"City not found"**
- Check spelling (e.g. "New York" not "Newyork")
- Try adding country code: "London,UK"

**"Invalid API key"**
- Verify your `.env` file is saved correctly
- Check the key hasn't expired in your OWM dashboard
- New keys take up to 30 minutes to activate

**"Network error"**
- Check your internet connection
- Verify `VITE_API_BASE_URL` is correct in `.env`

**Geolocation not working**
- Make sure you're on HTTPS or localhost
- Allow location permission in browser settings

---

## 📦 Dependencies

```json
{
  "react":    "^18.2.0",
  "react-dom":"^18.2.0",
  "axios":    "^1.6.2",
  "recharts": "^2.10.1"
}
```

---

## 📝 License

MIT — free to use and modify.

---

## 👨‍💻 Author

Built with ❤️ using React 18 + Vite + OpenWeatherMap API
