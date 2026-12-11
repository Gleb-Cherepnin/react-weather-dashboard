import { afterEach, describe, expect, it, vi } from 'vitest';
import { searchCities, getWeather, describeWeather, weatherIcon } from './weatherApi';

const cityResponse = {
  results: [
    {
      id: 123,
      name: 'London',
      country: 'United Kingdom',
      admin1: 'England',
      latitude: 51.5,
      longitude: -0.1,
    },
  ],
};

const forecastResponse = {
  current: {
    temperature_2m: 18,
    apparent_temperature: 17,
    wind_speed_10m: 12,
    weather_code: 0,
    is_day: 1,
    time: '2026-12-11T12:00',
  },
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('searchCities', () => {
  it('returns an empty array for a short query', async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);

    expect(await searchCities(' L ')).toEqual([]);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('searches for a city and maps the response', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => cityResponse,
      }),
    );

    const result = await searchCities('London');

    expect(result).toEqual([
      {
        id: '123',
        name: 'London',
        country: 'United Kingdom',
        admin1: 'England',
        latitude: 51.5,
        longitude: -0.1,
      },
    ]);
  });

  it('tries another language when the first search has no results', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({
        ok: true,
        json: async () => ({}),
      })
      .mockResolvedValueOnce({
        ok: true,
        json: async () => cityResponse,
      });

    vi.stubGlobal('fetch', fetchMock);

    const result = await searchCities('London');

    expect(result).toHaveLength(1);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('returns an empty array when no results are found', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({}),
      }),
    );

    expect(await searchCities('Unknown')).toEqual([]);
  });

  it('throws an error when the search request fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }));

    await expect(searchCities('London')).rejects.toThrow('Ошибка поиска городов: 500');
  });
});

describe('getWeather', () => {
  it('returns weather data in metric units', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => forecastResponse,
      }),
    );

    const result = await getWeather(51.5, -0.1, 'metric');

    expect(result).toEqual({
      temperature: 18,
      apparentTemperature: 17,
      windSpeed: 12,
      weatherCode: 0,
      isDay: true,
      time: '2026-12-11T12:00',
    });
  });

  it('uses imperial units in the request', async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => forecastResponse,
    });

    vi.stubGlobal('fetch', fetchMock);

    await getWeather(51.5, -0.1, 'imperial');

    const url = String(fetchMock.mock.calls[0][0]);

    expect(url).toContain('temperature_unit=fahrenheit');
    expect(url).toContain('wind_speed_unit=mph');
  });

  it('throws an error when the weather request fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false }));

    await expect(getWeather(51.5, -0.1, 'metric')).rejects.toThrow('Не удалось загрузить погоду.');
  });
});

describe('describeWeather', () => {
  it.each([
    [0, 'Ясно'],
    [2, 'Переменная облачность'],
    [3, 'Пасмурно'],
    [45, 'Туман'],
    [51, 'Морось'],
    [61, 'Дождь'],
    [71, 'Снег'],
    [95, 'Гроза'],
    [999, 'Погодные условия неизвестны'],
  ])('describes weather code %i', (code, expected) => {
    expect(describeWeather(code)).toBe(expected);
  });
});

describe('weatherIcon', () => {
  it('returns sun or moon for clear weather', () => {
    expect(weatherIcon(0, true)).toBe('☀️');
    expect(weatherIcon(0, false)).toBe('🌙');
  });

  it.each([
    [1, '🌤️'],
    [3, '☁️'],
    [45, '🌫️'],
    [51, '🌦️'],
    [61, '🌧️'],
    [71, '❄️'],
    [95, '⛈️'],
    [999, '🌡️'],
  ])('returns an icon for weather code %i', (code, expected) => {
    expect(weatherIcon(code)).toBe(expected);
  });
});
