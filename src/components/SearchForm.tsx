import { useState, type SubmitEvent } from 'react';
import { useSearchParams } from 'react-router';

export function SearchForm() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [text, setText] = useState(searchParams.get('q') ?? '');

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    const query = text.trim();

    if (query) {
      setSearchParams({ q: query });
    } else {
      setSearchParams({});
    }
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <label htmlFor="search">Repository name</label>

      <input
        id="search"
        type="search"
        value={text}
        onChange={(event) => setText(event.target.value)}
      />

      <button type="submit">Search</button>
    </form>
  );
}
