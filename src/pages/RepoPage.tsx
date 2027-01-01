import { Link, useLocation, useParams } from 'react-router';
import { ErrorMessage } from '../components/ErrorMessage.tsx';
import { Loader } from '../components/Loader.tsx';
import { RepoDetails } from '../components/RepoDetails.tsx';
import { useRepo } from '../hooks/useRepo.ts';
import { queryKeys } from '../api/queryKeys.ts';
import { RefreshButton } from '../components/RefreshButton.tsx';

export function RepoPage() {
  const { owner = '', repo = '' } = useParams();
  const { state } = useLocation();

  const from = typeof state?.from === 'string' ? state.from : '';

  const { data, error, isLoading, isFetching, isError, refetch } = useRepo(owner, repo);

  return (
    <section>
      <h2>{data?.full_name ?? `${owner}/${repo}`}</h2>

      {isLoading && <Loader />}

      {isFetching && !isLoading && <Loader text="Updating..." />}

      {isError && error && (
        <ErrorMessage error={error} onRetry={() => refetch()} isRetrying={isFetching} />
      )}

      {data && (
        <>
          <RefreshButton queryKey={queryKeys.repo(owner, repo)} isRefreshing={isFetching} />

          <RepoDetails repository={data} />
        </>
      )}

      <Link to={`/${from}`}>Back to search</Link>
    </section>
  );
}
