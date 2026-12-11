import type { SavedLocation, WeatherData } from '../types/weather';

export type LocationsAction =
  | { type: 'ADD'; location: SavedLocation }
  | { type: 'REMOVE'; id: string }
  | { type: 'FETCH_START'; id: string }
  | { type: 'FETCH_SUCCESS'; id: string; weather: WeatherData }
  | { type: 'FETCH_ERROR'; id: string; error: string };

export function locationsReducer(state: SavedLocation[], action: LocationsAction): SavedLocation[] {
  switch (action.type) {
    case 'ADD':
      if (state.some((location) => location.id === action.location.id)) {
        return state;
      }

      return [...state, action.location];

    case 'REMOVE':
      return state.filter((location) => location.id !== action.id);

    case 'FETCH_START':
      return state.map((location) =>
        location.id === action.id ? { ...location, status: 'loading', error: undefined } : location,
      );

    case 'FETCH_SUCCESS':
      return state.map((location) =>
        location.id === action.id
          ? {
              ...location,
              status: 'success',
              weather: {
                tempC:
                  location.units === 'metric'
                    ? action.weather.temperature
                    : (action.weather.temperature - 32) * (5 / 9),
                code: action.weather.weatherCode,
                fetchedAt: Date.now(),
              },
              error: undefined,
            }
          : location,
      );

    case 'FETCH_ERROR':
      return state.map((location) =>
        location.id === action.id
          ? { ...location, status: 'error', error: action.error }
          : location,
      );

    default:
      return state;
  }
}
