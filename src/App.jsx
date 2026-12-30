import { useState } from 'react';
import WeatherCard from './WeatherCard.jsx';
import './App.css';

function App() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmedCity = city.trim();
    if (!trimmedCity) return;

    setLoading(true);
    setError('');
    setWeather(null);

    try {
      // 1. Turn the city name into latitude and longitude
      const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(trimmedCity)}&count=1`;
      const geoResponse = await fetch(geoUrl);
      if (!geoResponse.ok) {
        throw new Error('Could not look up that city. Please try again.');
      }

      const geoData = await geoResponse.json();
      if (!geoData.results || geoData.results.length === 0) {
        throw new Error(`No city found for "${trimmedCity}".`);
      }

      const place = geoData.results[0];

      // 2. Fetch the current weather for those coordinates
      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,weather_code`;
      const weatherResponse = await fetch(weatherUrl);
      if (!weatherResponse.ok) {
        throw new Error('Could not load weather data. Please try again.');
      }

      const weatherData = await weatherResponse.json();

      setWeather({
        city: place.name,
        country: place.country,
        temperature: weatherData.current.temperature_2m,
        weatherCode: weatherData.current.weather_code,
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="app">
      <header className="app-header">
        <h1>Weather</h1>
      </header>

      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search city..."
          aria-label="City name"
          value={city}
          onChange={(event) => setCity(event.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? 'Searching...' : 'Search'}
        </button>
      </form>

      {loading && <p className="status">Loading weather...</p>}
      {error && <p className="error">{error}</p>}

      {weather && (
        <WeatherCard
          city={weather.city}
          country={weather.country}
          temperature={weather.temperature}
          weatherCode={weather.weatherCode}
        />
      )}
    </main>
  );
}

export default App;
