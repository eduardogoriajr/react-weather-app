import WeatherIcon from './WeatherIcon.jsx';

const WEATHER_DESCRIPTIONS = {
  0: { label: 'Clear sky', iconType: 'clear' },
  1: { label: 'Mainly clear', iconType: 'clear' },
  2: { label: 'Partly cloudy', iconType: 'partly-cloudy' },
  3: { label: 'Overcast', iconType: 'cloudy' },
  45: { label: 'Foggy', iconType: 'fog' },
  48: { label: 'Rime fog', iconType: 'fog' },
  51: { label: 'Light drizzle', iconType: 'rain' },
  53: { label: 'Drizzle', iconType: 'rain' },
  55: { label: 'Dense drizzle', iconType: 'rain' },
  61: { label: 'Light rain', iconType: 'rain' },
  63: { label: 'Rain', iconType: 'rain' },
  65: { label: 'Heavy rain', iconType: 'rain' },
  66: { label: 'Freezing rain', iconType: 'snow' },
  67: { label: 'Heavy freezing rain', iconType: 'snow' },
  71: { label: 'Light snow', iconType: 'snow' },
  73: { label: 'Snow', iconType: 'snow' },
  75: { label: 'Heavy snow', iconType: 'snow' },
  77: { label: 'Snow grains', iconType: 'snow' },
  80: { label: 'Light rain showers', iconType: 'rain' },
  81: { label: 'Rain showers', iconType: 'rain' },
  82: { label: 'Heavy rain showers', iconType: 'storm' },
  85: { label: 'Snow showers', iconType: 'snow' },
  86: { label: 'Heavy snow showers', iconType: 'snow' },
  95: { label: 'Thunderstorm', iconType: 'storm' },
  96: { label: 'Thunderstorm with hail', iconType: 'storm' },
  99: { label: 'Severe thunderstorm', iconType: 'storm' },
};

function getWeatherInfo(code) {
  return WEATHER_DESCRIPTIONS[code] || { label: 'Unknown', iconType: 'unknown' };
}

function WeatherCard({ city, country, temperature, weatherCode }) {
  const { label, iconType } = getWeatherInfo(weatherCode);

  return (
    <section className="weather-card" aria-label={`Current weather in ${city}`}>
      <div className="weather-card-header">
        <div>
          <h2 className="weather-city">{city}</h2>
          {country && <p className="weather-country">{country}</p>}
        </div>
        <WeatherIcon type={iconType} />
      </div>

      <div className="weather-card-body">
        <p className="weather-temp">
          {Math.round(temperature)}
          <span className="weather-unit">°C</span>
        </p>
        <p className="weather-label">{label}</p>
      </div>
    </section>
  );
}

export default WeatherCard;
