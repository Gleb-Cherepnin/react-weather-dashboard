import { Link, useLocation } from 'react-router';
import type { Repository } from '../api/types.ts';

interface RepoCardProps {
  repository: Repository;
}

export function RepoCard({ repository }: RepoCardProps) {
  const { search } = useLocation();

  return (
    <li className="repo-card">
      <h3>
        <Link to={`/repos/${repository.full_name}`} state={{ from: search }}>
          {repository.full_name}
        </Link>
      </h3>

      <p>{repository.description ?? 'No description'}</p>

      <p>⭐ {repository.stargazers_count}</p>

      {repository.language && <p>{repository.language}</p>}
    </li>
  );
}
