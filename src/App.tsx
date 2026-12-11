import { useEffect, useReducer, useState } from 'react';
import { CurrentWeather } from './components/CurrentWeather';
import { ErrorTestButton } from './components/ErrorBoundary';
import { SavedLocations } from './components/SavedLocations';
import { SearchBar } from './components/SearchBar';
import { UnitsSelector } from './components/UnitsSelector';
import { useLocalStorage } from './hooks/useLocalStorage';
import { locationsReducer } from './reducer/locationsReducer';
import { getWeather, searchCities } from './services/weatherApi';
import type { City, SavedLocation, Units, WeatherData } from './types/weather';
import './styles.css';

interface SelectedWeather {
  city: City;
  weather: WeatherData;
}

interface WeatherControlsProps {
  units: Units;
  onUnitsChange: (units: Units) => void;
  onCitySelect: (city: City) => void;
}

function WeatherControls({ units, onUnitsChange, onCitySelect }: WeatherControlsProps) {
  return (
    <section className="hero">
      <p className="eyebrow">ПОГОДА В ЛЮБОЙ ТОЧКЕ МИРА</p>
      <h1>
        Найдите своё
        <br />
        <span>идеальное небо.</span>
      </h1>
      <p className="hero-copy">Актуальная погода для любого города.</p>

      <SearchBar onSearch={searchCities} onSelect={onCitySelect} />

      <div className="hero-units">
        <UnitsSelector units={units} onChange={onUnitsChange} />
      </div>
    </section>
  );
}

export function App() {
  const [units, setUnits] = useState<Units>('metric');
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [selected, setSelected] = useState<SelectedWeather | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [testError, setTestError] = useState(false);

  const [storedLocations, setStoredLocations] = useLocalStorage<SavedLocation[]>(
    'saved-locations',
    [],
  );

  const [locations, dispatch] = useReducer(locationsReducer, storedLocations);

  const [refreshRequest, setRefreshRequest] = useState<{
    id: string;
    token: number;
  } | null>(null);

  useEffect(() => {
    setStoredLocations(locations);
  }, [locations, setStoredLocations]);

  // Загружаем погоду выбранного города.
  useEffect(() => {
    if (!selectedCity) return;

    const controller = new AbortController();

    async function fetchSelectedWeather() {
      setLoading(true);
      setError('');
      setSelected(null);

      try {
        const weather = await getWeather(
          selectedCity!.latitude,
          selectedCity!.longitude,
          units,
          controller.signal,
        );

        setSelected({ city: selectedCity!, weather });
      } catch (cause) {
        if (controller.signal.aborted) return;

        setError(cause instanceof Error ? cause.message : 'Не удалось загрузить погоду.');
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    void fetchSelectedWeather();

    return () => controller.abort();
  }, [selectedCity, units]);

  // Обновляем погоду сохранённого города.
  useEffect(() => {
    if (!refreshRequest) return;

    const foundLocation = locations.find((item) => item.id === refreshRequest.id);

    if (!foundLocation) return;

    const location = foundLocation;

    const controller = new AbortController();

    async function refreshLocation() {
      dispatch({ type: 'FETCH_START', id: location.id });

      try {
        const weather = await getWeather(
          location.latitude,
          location.longitude,
          location.units,
          controller.signal,
        );

        dispatch({
          type: 'FETCH_SUCCESS',
          id: location.id,
          weather,
        });
      } catch (cause) {
        if (controller.signal.aborted) return;

        dispatch({
          type: 'FETCH_ERROR',
          id: location.id,
          error: cause instanceof Error ? cause.message : 'Не удалось обновить погоду.',
        });
      }
    }

    void refreshLocation();

    return () => controller.abort();
  }, [refreshRequest, locations]);

  function handleSelect(city: City) {
    setSelectedCity(city);
  }

  function changeUnits(nextUnits: Units) {
    setUnits(nextUnits);
  }

  function handleSave() {
    if (!selected) return;

    const location: SavedLocation = {
      id: selected.city.id,
      name: selected.city.name,
      latitude: selected.city.latitude,
      longitude: selected.city.longitude,
      units,
      weather: {
        tempC:
          units === 'metric'
            ? selected.weather.temperature
            : (selected.weather.temperature - 32) * (5 / 9),
        code: selected.weather.weatherCode,
        fetchedAt: Date.now(),
      },
      status: 'success',
    };

    dispatch({ type: 'ADD', location });
  }

  function handleRefresh(id: string) {
    setRefreshRequest((previous) => ({
      id,
      token: (previous?.token ?? 0) + 1,
    }));
  }

  return (
    <main className="app-shell">
      <WeatherControls units={units} onUnitsChange={changeUnits} onCitySelect={handleSelect} />

      {loading && <div className="loading-panel">Получаем данные о погоде…</div>}

      {error && (
        <p className="inline-error centered" role="alert">
          {error}
        </p>
      )}

      {selected && (
        <>
          <CurrentWeather city={selected.city} weather={selected.weather} units={units} />

          <button type="button" onClick={handleSave}>
            Сохранить город
          </button>
        </>
      )}

      <SavedLocations
        locations={locations}
        onRemove={(id) => dispatch({ type: 'REMOVE', id })}
        onRefresh={handleRefresh}
      />

      <button type="button" onClick={() => setTestError(true)}>
        Проверить Error Boundary
      </button>

      <ErrorTestButton enabled={testError} />
    </main>
  );
}
