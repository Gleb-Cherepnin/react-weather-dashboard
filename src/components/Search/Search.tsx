
import { useSearchParams } from 'react-router';
import './Search.css';

export function Search() {
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get('search') ?? '';

  function handleSearch(value: string) {
    const params = new URLSearchParams(searchParams);

    params.set('page', '1');

    if (value.trim()) {
      params.set('search', value);
    } else {
      params.delete('search');
    }

    setSearchParams(params);
  }

  return (
    <input
      className="search"
      type="search"
      placeholder="Search characters..."
      value={search}
      onChange={(event) => handleSearch(event.target.value)}
    />
  );
}
