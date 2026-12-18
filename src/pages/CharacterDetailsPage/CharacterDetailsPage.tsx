
import { useEffect, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router';
import { Loader } from '../../components/Loader/Loader';
import { getCharacter } from '../../services/charactersApi';
import type { Character } from '../../types/character';

export function CharacterDetailsPage() {
  const { id } = useParams();
  const [searchParams] = useSearchParams();

  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let cancelled = false;

    async function loadCharacter() {
      if (!id || !/^\d+$/.test(id)) {
        setError('Invalid character ID.');
        setLoading(false);
        return;
      }

      setLoading(true);
      setError('');

      try {
        const data = await getCharacter(id);

        if (!cancelled) {
          setCharacter(data);
        }
      } catch {
        if (!cancelled) {
          setError('Character not found.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadCharacter();

    return () => {
      cancelled = true;
    };
  }, [id]);

  const query = searchParams.toString();
  const backUrl = query ? `/?${query}` : '/?page=1';

  return (
    <section className="character-details">
      <Link to={backUrl}>Close details ✕</Link>

      {loading && <Loader />}

      {error && <p role="alert">{error}</p>}

      {character && !loading && (
        <div>
          <h2>{character.name}</h2>
          <img src={character.image} alt={character.name} />

          <p>Status: {character.status}</p>
          <p>Species: {character.species}</p>
          <p>Gender: {character.gender}</p>
          <p>Origin: {character.origin.name}</p>
          <p>Location: {character.location.name}</p>
        </div>
      )}
    </section>
  );
}
