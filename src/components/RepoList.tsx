import type { Repository } from '../api/types.ts';
import { RepoCard } from './RepoCard.tsx';

interface RepoListProps {
  repositories: Repository[];
}

export function RepoList({ repositories }: RepoListProps) {
  return (
    <ul className="repo-list">
      {repositories.map((repository) => (
        <RepoCard key={repository.id} repository={repository} />
      ))}
    </ul>
  );
}
