import { WeatherCard } from './WeatherCard';
import type { SavedLocation } from '../types/weather';

interface SavedLocationsProps {
  locations: SavedLocation[];
  onRemove: (id: string) => void;
  onRefresh: (id: string) => void;
}

export function SavedLocations({ locations, onRemove, onRefresh }: SavedLocationsProps) {
  if (locations.length === 0) {
    return null;
  }

  return (
    <section className="saved-locations">
      <h2>Сохранённые города</h2>

      <div className="saved-locations-list">
        {locations.map((location) => (
          <WeatherCard
            key={location.id}
            location={location}
            onRemove={onRemove}
            onRefresh={onRefresh}
          />
        ))}
      </div>
    </section>
  );
}
