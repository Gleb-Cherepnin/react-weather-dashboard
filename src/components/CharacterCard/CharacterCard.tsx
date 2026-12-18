
import { Link, useLocation } from 'react-router';
import type { Character } from '../../types/character';
import './CharacterCard.css';

interface CharacterCardProps {
  character: Character;
}

export function CharacterCard({ character }: CharacterCardProps) {
  const location = useLocation();

  return (
    <Link
      className="character-card"
      to={`/character/${character.id}${location.search}`}
    >
      <img src={character.image} alt={character.name} />
      <div className="character-card__info">
        <h3>{character.name}</h3>
        <p>{character.species}</p>
        <p>{character.status}</p>
      </div>
    </Link>
  );
}
