import './App.css'
import { useState, useEffect } from 'react'
import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'
import PrayerTimes from './components/PrayerTimes'
import { searchCity, getWeather, getPrayerTimes } from './services/api'
import { formatDateForAladhan } from './utils/formatDate'
import { loadLastCity, saveLastCity } from './utils/storage'

function getInitialTheme() {
  const saved = localStorage.getItem('theme')
  if (saved === 'light' || saved === 'dark') return saved

  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'dark'
    : 'light'
}

function App() {
  const [theme, setTheme] = useState(getInitialTheme)
  const [results, setResults] = useState([])
  const [weather, setWeather] = useState(null)
  const [prayer, setPrayer] = useState(null)

  const [selectedCity, setSelectedCity] = useState(loadLastCity)

  const [searching, setSearching] = useState(false)
  const [searchMessage, setSearchMessage] = useState('')

  const [weatherLoading, setWeatherLoading] = useState(false)
  const [weatherError, setWeatherError] = useState('')

  const [prayerLoading, setPrayerLoading] = useState(false)
  const [prayerError, setPrayerError] = useState('')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  function toggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  async function handleSearch(name) {
    setSearching(true)
    setSearchMessage('')
    setResults([])

    try {
      const cities = await searchCity(name)
      setResults(cities)
      if (cities.length === 0) {
        setSearchMessage(`Kota "${name}" tidak ditemukan.`)
      }
    } catch {
      setSearchMessage('Gagal mencari kota. Periksa koneksi internet lalu coba lagi.')
    } finally {
      setSearching(false)
    }
  }

  function handleSelect(city) {
    setWeather(null)
    setPrayer(null)
    setSelectedCity(city)
    setResults([])
  }

  useEffect(() => {
    if (!selectedCity) return

    let ignore = false

    async function loadWeather() {
      setWeatherLoading(true)
      setWeatherError('')
      try {
        const data = await getWeather(
          selectedCity.latitude,
          selectedCity.longitude
        )
        if (!ignore) setWeather(data)
      } catch {
        if (!ignore) setWeatherError('Gagal memuat data cuaca.')
      } finally {
        if (!ignore) setWeatherLoading(false)
      }
    }

    loadWeather()

    return () => {
      ignore = true
    }
  }, [selectedCity])

  useEffect(() => {
    if (!selectedCity) return

    let ignore = false

    async function loadPrayerTimes() {
      setPrayerLoading(true)
      setPrayerError('')
      try {
        const data = await getPrayerTimes(
          selectedCity.latitude,
          selectedCity.longitude,
          formatDateForAladhan()
        )
        if (!ignore) setPrayer(data)
      } catch {
        if (!ignore) setPrayerError('Gagal memuat jadwal sholat.')
      } finally {
        if (!ignore) setPrayerLoading(false)
      }
    }

    loadPrayerTimes()

    return () => {
      ignore = true
    }
  }, [selectedCity])

  useEffect(() => {
    if (selectedCity) saveLastCity(selectedCity)
  }, [selectedCity])

  return (
    <div className="app">
      <header className="header">
        <h1>Weather & Prayer Dashboard</h1>
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === 'dark' ? '☀️ Terang' : '🌙 Gelap'}
        </button>
      </header>

      <SearchBar onSearch={handleSearch} disabled={searching} />

      {searchMessage && <p className="status">{searchMessage}</p>}

      <ul className="results">
        {results.map((city) => (
          <li key={city.id}>
            <button onClick={() => handleSelect(city)}>
              {city.name}, {city.admin1}, {city.country}
            </button>
          </li>
        ))}
      </ul>

      {selectedCity && (
        <div className="cards">
          <section>
            {weatherLoading && <p className="status">Memuat cuaca...</p>}
            {weatherError && <p className="status error">{weatherError}</p>}
            {weather && <WeatherCard city={selectedCity} weather={weather} />}
          </section>

          <section>
            {prayerLoading && <p className="status">Memuat jadwal sholat...</p>}
            {prayerError && <p className="status error">{prayerError}</p>}
            {prayer && <PrayerTimes prayer={prayer} />}
          </section>
        </div>
      )}
    </div>
  )
}

export default App
