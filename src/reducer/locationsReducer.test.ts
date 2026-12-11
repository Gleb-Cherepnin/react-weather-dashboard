import { describe, expect, it } from 'vitest';
import { locationsReducer } from './locationsReducer';
import type { SavedLocation, WeatherData } from '../types/weather';

const location: SavedLocation = {
  id: '1',
  name: 'London',
  latitude: 51.5,
  longitude: -0.1,
  units: 'metric',
  status: 'idle',
};

const weather: WeatherData = {
  temperature: 18,
  apparentTemperature: 17,
  windSpeed: 12,
  weatherCode: 0,
  isDay: true,
  time: '2026-12-11T12:00',
};

describe('locationsReducer', () => {
  it('adds a location', () => {
    expect(locationsReducer([], { type: 'ADD', location })).toEqual([location]);
  });

  it('does not add a duplicate location', () => {
    expect(locationsReducer([location], { type: 'ADD', location })).toHaveLength(1);
  });

  it('removes a location', () => {
    expect(locationsReducer([location], { type: 'REMOVE', id: '1' })).toEqual([]);
  });

  it('sets loading status', () => {
    expect(locationsReducer([location], { type: 'FETCH_START', id: '1' })[0].status).toBe(
      'loading',
    );
  });

  it('saves weather after successful request', () => {
    const result = locationsReducer([location], { type: 'FETCH_SUCCESS', id: '1', weather });

    expect(result[0].status).toBe('success');
    expect(result[0].weather?.tempC).toBe(18);
    expect(result[0].weather?.code).toBe(0);
  });

  it('converts Fahrenheit to Celsius', () => {
    const imperialLocation = { ...location, units: 'imperial' as const };
    const result = locationsReducer([imperialLocation], {
      type: 'FETCH_SUCCESS',
      id: '1',
      weather: { ...weather, temperature: 68 },
    });

    expect(result[0].weather?.tempC).toBe(20);
  });

  it('sets error status after failed request', () => {
    const result = locationsReducer([location], {
      type: 'FETCH_ERROR',
      id: '1',
      error: 'Network error',
    });

    expect(result[0].status).toBe('error');
    expect(result[0].error).toBe('Network error');
  });

  it('does not change other locations', () => {
    const anotherLocation = { ...location, id: '2', name: 'Paris' };
    const result = locationsReducer([location, anotherLocation], { type: 'REMOVE', id: '1' });

    expect(result).toEqual([anotherLocation]);
  });
});
