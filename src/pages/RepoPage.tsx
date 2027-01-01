import { Link, useLocation, useParams } from 'react-router';
import { useRepo } from '../hooks/useRepo.ts';

export function RepoPage() {
  const { owner = '', repo = '' } = useParams();
  const { state } = useLocation();

  const from = typeof state?.from === 'string' ? state.from : '';

  const { data, isLoading, isError } = useRepo(owner, repo);

  return (
    <section>
      <h2>{data?.full_name ?? `${owner}/${repo}`}</h2>

      {isLoading && <p>Loading...</p>}

      {isError && <p>Something went wrong</p>}

      {data && (
        <>
          <p>{data.description ?? 'No description'}</p>

          <dl className="repo-details">
            <dt>Subscribers</dt>
            <dd>{data.subscribers_count}</dd>

            <dt>Stars</dt>
            <dd>{data.stargazers_count}</dd>

            <dt>Forks</dt>
            <dd>{data.forks_count}</dd>

            <dt>Open issues</dt>
            <dd>{data.open_issues_count}</dd>

            <dt>License</dt>
            <dd>{data.license?.name ?? 'No license'}</dd>

            <dt>Topics</dt>
            <dd>{data.topics.length > 0 ? data.topics.join(', ') : 'No topics'}</dd>
          </dl>

          <p>
            <a href={data.html_url} target="_blank" rel="noreferrer">
              View on GitHub
            </a>
          </p>
        </>
      )}

      <Link to={`/${from}`}>Back to search</Link>
    </section>
  );
}
