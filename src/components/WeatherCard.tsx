import type { SavedLocation } from '../types/weather';
import { describeWeather, weatherIcon } from '../services/weatherApi';

interface WeatherCardProps {
  location: SavedLocation;
  onRemove: (id: string) => void;
  onRefresh: (id: string) => void;
}

export function WeatherCard({ location, onRemove, onRefresh }: WeatherCardProps) {
  return (
    <article className="saved-card">
      <div>
        <h3>{location.name}</h3>

        {location.status === 'loading' && <p>Загружаем погоду…</p>}

        {location.status === 'error' && (
          <p className="inline-error" role="alert">
            {location.error}
          </p>
        )}

        {location.status === 'success' && location.weather && (
          <div>
            <span aria-hidden="true">{weatherIcon(location.weather.code)}</span>
            <strong>{Math.round(location.weather.tempC)} °C</strong>
            <p>{describeWeather(location.weather.code)}</p>
          </div>
        )}

        {location.status === 'idle' && <p>Погода ещё не загружена</p>}
      </div>

      <div className="saved-card-actions">
        <button type="button" onClick={() => onRefresh(location.id)}>
          Обновить
        </button>

        <button type="button" onClick={() => onRemove(location.id)}>
          Удалить
        </button>
      </div>
    </article>
  );
}
