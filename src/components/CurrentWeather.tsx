import type { City, Units, WeatherData } from '../types/weather';
import { describeWeather, weatherIcon } from '../services/weatherApi';

interface CurrentWeatherProps {
  city: City;
  weather: WeatherData;
  units: Units;
}

export function CurrentWeather({ city, weather, units }: CurrentWeatherProps) {
  const symbol = units === 'metric' ? '°C' : '°F';

  return (
    <section className="current-card">
      <div className="current-topline">
        <div>
          <p className="eyebrow">ТЕКУЩАЯ ПОГОДА</p>
          <h2>{city.name}</h2>
          <p className="muted">{[city.admin1, city.country].filter(Boolean).join(', ')}</p>
        </div>
      </div>

      <div className="temperature-row">
        <span className="weather-emoji" aria-hidden="true">
          {weatherIcon(weather.weatherCode, weather.isDay)}
        </span>

        <div>
          <p className="temperature">
            {Math.round(weather.temperature)}
            <span>{symbol}</span>
          </p>
          <p className="condition">{describeWeather(weather.weatherCode)}</p>
        </div>
      </div>

      <div className="weather-details">
        <div>
          <span>Ощущается как</span>
          <strong>
            {Math.round(weather.apparentTemperature)}
            {symbol}
          </strong>
        </div>

        <div>
          <span>Скорость ветра</span>
          <strong>
            {Math.round(weather.windSpeed)} {units === 'metric' ? 'км/ч' : 'миль/ч'}
          </strong>
        </div>
      </div>

      <p className="updated-at">Обновлено: {new Date(weather.time).toLocaleString('ru-RU')}</p>
    </section>
  );
}
