
import { useEffect, useState } from 'react';
import { Outlet, useSearchParams } from 'react-router';
import { CharacterCard } from '../../components/CharacterCard/CharacterCard';
import { Loader } from '../../components/Loader/Loader';
import { Pagination } from '../../components/Pagination/Pagination';
import { Search } from '../../components/Search/Search';
import { getCharacters } from '../../services/charactersApi';
import type { Character } from '../../types/character';

export function CharactersPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const page = Math.max(1, Number(searchParams.get('page')) || 1);
  const search = searchParams.get('search') ?? '';

  const [characters, setCharacters] = useState<Character[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!searchParams.has('page')) {
      const params = new URLSearchParams(searchParams);
      params.set('page', '1');
      setSearchParams(params, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    let cancelled = false;

    async function loadCharacters() {
      setLoading(true);
      setError('');

      try {
        const data = await getCharacters(page, search);

        if (!cancelled) {
          setCharacters(data.results);
          setTotalPages(data.info.pages);
        }
      } catch {
        if (!cancelled) {
          setCharacters([]);
          setTotalPages(0);
          setError('No characters found.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadCharacters();

    return () => {
      cancelled = true;
    };
  }, [page, search]);

  return (
    <section>
      <h2>Characters</h2>
      <Search />

      {loading && <Loader />}

      {error && <p role="alert">{error}</p>}

      {!loading && !error && (
        <>
          <div className="characters-grid">
            {characters.map((character) => (
              <CharacterCard
                key={character.id}
                character={character}
              />
            ))}
          </div>

          {totalPages > 0 && (
            <Pagination
              currentPage={page}
              totalPages={totalPages}
            />
          )}
        </>
      )}

      <Outlet />
    </section>
  );
}
