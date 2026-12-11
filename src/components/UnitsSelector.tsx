import type { Units } from '../types/weather';

interface UnitsSelectorProps {
  units: Units;
  onChange: (units: Units) => void;
}

export function UnitsSelector({ units, onChange }: UnitsSelectorProps) {
  return (
    <div className="unit-switch" aria-label="Единицы измерения">
      <button
        className={units === 'metric' ? 'active' : ''}
        onClick={() => onChange('metric')}
        type="button"
      >
        °C
      </button>

      <button
        className={units === 'imperial' ? 'active' : ''}
        onClick={() => onChange('imperial')}
        type="button"
      >
        °F
      </button>
    </div>
  );
}
