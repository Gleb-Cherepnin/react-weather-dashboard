import { fireEvent, render, screen, act } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { App } from './App';
import type { City, WeatherData } from './types/weather';

const { searchCities, getWeather } = vi.hoisted(() => ({
  searchCities: vi.fn(),
  getWeather: vi.fn(),
}));

vi.mock('./services/weatherApi', () => ({
  searchCities,
  getWeather,
}));

vi.mock('./components/SearchBar', () => ({
  SearchBar: ({
    onSearch,
    onSelect,
  }: {
    onSearch: (query: string) => Promise<City[]>;
    onSelect: (city: City) => void;
  }) => (
    <button
      type="button"
      onClick={async () => {
        const cities = await onSearch('London');
        if (cities[0]) onSelect(cities[0]);
      }}
    >
      Найти London
    </button>
  ),
}));

vi.mock('./components/CurrentWeather', () => ({
  CurrentWeather: ({ city }: { city: City }) => (
    <div data-testid="current-weather">{city.name}</div>
  ),
}));

const city: City = {
  id: '1',
  name: 'London',
  country: 'United Kingdom',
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

describe('Weather Dashboard', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
    searchCities.mockResolvedValue([city]);
    getWeather.mockResolvedValue(weather);
  });

  it('renders the dashboard heading', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', {
        name: /найдите своё\s*идеальное небо/iu,
      }),
    ).toBeInTheDocument();
  });

  it('searches for a city and displays its weather', async () => {
    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Найти London' }));

    expect(await screen.findByTestId('current-weather')).toHaveTextContent('London');

    expect(searchCities).toHaveBeenCalledWith('London');
    expect(getWeather).toHaveBeenCalledWith(
      city.latitude,
      city.longitude,
      'metric',
      expect.any(AbortSignal),
    );
  });

  it('shows loading while weather is being fetched', async () => {
    let resolveWeather!: (value: WeatherData) => void;

    getWeather.mockReturnValue(
      new Promise<WeatherData>((resolve) => {
        resolveWeather = resolve;
      }),
    );

    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Найти London' }));

    expect(await screen.findByText(/получаем данные о погоде/i)).toBeInTheDocument();

    await act(async () => {
      resolveWeather(weather);
    });

    expect(await screen.findByTestId('current-weather')).toHaveTextContent('London');
  });

  it('shows an error when weather request fails', async () => {
    getWeather.mockRejectedValue(new Error('Network error'));

    render(<App />);

    fireEvent.click(screen.getByRole('button', { name: 'Найти London' }));

    expect(await screen.findByRole('alert')).toHaveTextContent('Network error');
  });
});
