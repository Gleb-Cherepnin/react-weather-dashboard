import { useState, type FormEvent } from 'react';
import type { City } from '../types/weather';

interface SearchBarProps {
  onSearch: (query: string) => Promise<City[]>;
  onSelect: (city: City) => void;
}

interface SearchFormProps {
  query: string;
  loading: boolean;
  onQueryChange: (query: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
}

function SearchForm({ query, loading, onQueryChange, onSubmit }: SearchFormProps) {
  return (
    <form className="search-form" onSubmit={onSubmit}>
      <span className="search-icon" aria-hidden="true">
        ⌕
      </span>
      <input
        aria-label="Название города"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder="Найти город..."
      />
      <button type="submit" disabled={loading || !query.trim()}>
        {loading ? 'Поиск…' : 'Найти'}
      </button>
    </form>
  );
}

interface SearchResultsProps {
  results: City[];
  onSelect: (city: City) => void;
  onClear: () => void;
}

function SearchResults({ results, onSelect, onClear }: SearchResultsProps) {
  if (results.length === 0) return null;

  return (
    <div className="search-results">
      <p className="results-caption">Выберите местоположение</p>
      {results.map((city) => (
        <button
          className="result-item"
          key={city.id}
          onClick={() => {
            onSelect(city);
            onClear();
          }}
          type="button"
        >
          <span>
            <strong>{city.name}</strong>
            <small>{[city.admin1, city.country].filter(Boolean).join(', ')}</small>
          </span>
          <span aria-hidden="true">↗</span>
        </button>
      ))}
    </div>
  );
}

export function SearchBar({ onSearch, onSelect }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<City[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError('');
    setResults([]);

    try {
      const cities = await onSearch(query.trim());
      setResults(cities);
      if (cities.length === 0) setError('Ничего не найдено. Попробуйте другое название.');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Ошибка поиска.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="search-section">
      <SearchForm
        query={query}
        loading={loading}
        onQueryChange={setQuery}
        onSubmit={handleSubmit}
      />
      {error && (
        <p className="inline-error" role="alert">
          {error}
        </p>
      )}
      <SearchResults results={results} onSelect={onSelect} onClear={() => setResults([])} />
    </section>
  );
}
