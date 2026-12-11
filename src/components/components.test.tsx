import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { CurrentWeather } from './CurrentWeather';
import { ErrorBoundary, ErrorTestButton } from './ErrorBoundary';
import { SavedLocations } from './SavedLocations';
import { SearchBar } from './SearchBar';
import { UnitsSelector } from './UnitsSelector';
import { WeatherCard } from './WeatherCard';
import type { City, SavedLocation, WeatherData } from '../types/weather';

const city: City = {
  id: '1',
  name: 'London',
  country: 'United Kingdom',
  admin1: 'England',
  latitude: 51.5,
  longitude: -0.1,
};

const weather: WeatherData = {
  temperature: 18,
  apparentTemperature: 17,
  windSpeed: 12,
  weatherCode: 0,
  isDay: true,
  time: '2026-12-11T12:00',
};

const location: SavedLocation = {
  id: '1',
  name: 'London',
  latitude: 51.5,
  longitude: -0.1,
  units: 'metric',
  status: 'success',
  weather: { tempC: 18, code: 0, fetchedAt: 1000 },
};

describe('CurrentWeather', () => {
  it('displays city and weather in Celsius', () => {
    render(<CurrentWeather city={city} weather={weather} units="metric" />);

    expect(screen.getByRole('heading', { name: 'London' })).toBeInTheDocument();
    expect(screen.getByText('18')).toBeInTheDocument();
    expect(screen.getByText('°C')).toBeInTheDocument();
    expect(screen.getByText('Ясно')).toBeInTheDocument();
    expect(screen.getByText(/Скорость ветра/)).toBeInTheDocument();
  });

  it('displays Fahrenheit units', () => {
    render(<CurrentWeather city={city} weather={weather} units="imperial" />);

    expect(screen.getAllByText('°F').length).toBeGreaterThan(0);
    expect(screen.getByText('12 миль/ч')).toBeInTheDocument();
  });
});

describe('UnitsSelector', () => {
  it('calls onChange when a unit is selected', () => {
    const onChange = vi.fn();

    render(<UnitsSelector units="metric" onChange={onChange} />);

    fireEvent.click(screen.getByRole('button', { name: '°F' }));

    expect(onChange).toHaveBeenCalledWith('imperial');
  });

  it('marks the selected unit as active', () => {
    render(<UnitsSelector units="imperial" onChange={vi.fn()} />);

    expect(screen.getByRole('button', { name: '°F' })).toHaveClass('active');
    expect(screen.getByRole('button', { name: '°C' })).not.toHaveClass('active');
  });
});

describe('SearchBar', () => {
  it('searches and displays city results', async () => {
    const onSearch = vi.fn().mockResolvedValue([city]);
    const onSelect = vi.fn();

    render(<SearchBar onSearch={onSearch} onSelect={onSelect} />);

    fireEvent.change(screen.getByRole('textbox', { name: /название города/i }), {
      target: { value: 'London' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Найти' }));

    expect(await screen.findByText('London')).toBeInTheDocument();
    expect(onSearch).toHaveBeenCalledWith('London');

    fireEvent.click(screen.getByRole('button', { name: /London/ }));

    expect(onSelect).toHaveBeenCalledWith(city);
  });

  it('shows a message when no cities are found', async () => {
    const onSearch = vi.fn().mockResolvedValue([]);

    render(<SearchBar onSearch={onSearch} onSelect={vi.fn()} />);

    fireEvent.change(screen.getByRole('textbox', { name: /название города/i }), {
      target: { value: 'Unknown' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Найти' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Ничего не найдено');
  });

  it('shows an error when search fails', async () => {
    const onSearch = vi.fn().mockRejectedValue(new Error('Search failed'));

    render(<SearchBar onSearch={onSearch} onSelect={vi.fn()} />);

    fireEvent.change(screen.getByRole('textbox', { name: /название города/i }), {
      target: { value: 'London' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Найти' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Search failed');
  });

  it('disables the search button when the query is empty', () => {
    render(<SearchBar onSearch={vi.fn()} onSelect={vi.fn()} />);

    expect(screen.getByRole('button', { name: 'Найти' })).toBeDisabled();
  });
});

describe('WeatherCard', () => {
  it('displays successful weather data', () => {
    render(<WeatherCard location={location} onRemove={vi.fn()} onRefresh={vi.fn()} />);

    expect(screen.getByRole('heading', { name: 'London' })).toBeInTheDocument();
    expect(screen.getByText('18 °C')).toBeInTheDocument();
    expect(screen.getByText('Ясно')).toBeInTheDocument();
  });

  it('displays loading status', () => {
    render(
      <WeatherCard
        location={{ ...location, status: 'loading' }}
        onRemove={vi.fn()}
        onRefresh={vi.fn()}
      />,
    );

    expect(screen.getByText(/Загружаем погоду/)).toBeInTheDocument();
  });

  it('displays error status', () => {
    render(
      <WeatherCard
        location={{ ...location, status: 'error', error: 'Network error' }}
        onRemove={vi.fn()}
        onRefresh={vi.fn()}
      />,
    );

    expect(screen.getByRole('alert')).toHaveTextContent('Network error');
  });

  it('displays idle status', () => {
    render(
      <WeatherCard
        location={{ ...location, status: 'idle', weather: undefined }}
        onRemove={vi.fn()}
        onRefresh={vi.fn()}
      />,
    );

    expect(screen.getByText(/Погода ещё не загружена/)).toBeInTheDocument();
  });

  it('calls refresh and remove handlers', () => {
    const onRefresh = vi.fn();
    const onRemove = vi.fn();

    render(<WeatherCard location={location} onRemove={onRemove} onRefresh={onRefresh} />);

    fireEvent.click(screen.getByRole('button', { name: 'Обновить' }));
    fireEvent.click(screen.getByRole('button', { name: 'Удалить' }));

    expect(onRefresh).toHaveBeenCalledWith('1');
    expect(onRemove).toHaveBeenCalledWith('1');
  });
});

describe('SavedLocations', () => {
  it('renders nothing when there are no saved locations', () => {
    const { container } = render(
      <SavedLocations locations={[]} onRemove={vi.fn()} onRefresh={vi.fn()} />,
    );

    expect(container.firstChild).toBeNull();
  });

  it('renders saved locations', () => {
    render(<SavedLocations locations={[location]} onRemove={vi.fn()} onRefresh={vi.fn()} />);

    expect(screen.getByRole('heading', { name: 'Сохранённые города' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'London' })).toBeInTheDocument();
  });
});

describe('ErrorBoundary', () => {
  it('renders its children when there is no error', () => {
    render(
      <ErrorBoundary>
        <p>Application works</p>
      </ErrorBoundary>,
    );

    expect(screen.getByText('Application works')).toBeInTheDocument();
  });

  it('shows fallback when a child throws an error', async () => {
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <ErrorBoundary>
        <ErrorTestButton enabled />
      </ErrorBoundary>,
    );

    expect(await screen.findByRole('heading', { name: 'Что-то пошло не так' })).toBeInTheDocument();

    expect(screen.getByRole('button', { name: 'Перезагрузить страницу' })).toBeInTheDocument();

    await waitFor(() => {
      expect(consoleError).toHaveBeenCalled();
    });

    consoleError.mockRestore();
  });
});
