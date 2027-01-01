import type { RepositoryDetails } from '../api/types.ts';

interface RepoDetailsProps {
  repository: RepositoryDetails;
}

export function RepoDetails({ repository }: RepoDetailsProps) {
  return (
    <>
      <p>{repository.description ?? 'No description'}</p>

      <dl className="repo-details">
        <dt>Subscribers</dt>
        <dd>{repository.subscribers_count}</dd>

        <dt>Stars</dt>
        <dd>{repository.stargazers_count}</dd>

        <dt>Forks</dt>
        <dd>{repository.forks_count}</dd>

        <dt>Open issues</dt>
        <dd>{repository.open_issues_count}</dd>

        <dt>License</dt>
        <dd>{repository.license?.name ?? 'No license'}</dd>

        <dt>Topics</dt>
        <dd>{repository.topics.length > 0 ? repository.topics.join(', ') : 'No topics'}</dd>
      </dl>

      <p>
        <a href={repository.html_url} target="_blank" rel="noreferrer">
          View on GitHub
        </a>
      </p>
    </>
  );
}
