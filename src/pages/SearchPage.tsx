import { useSearchParams } from 'react-router';
import { PER_PAGE } from '../api/github.ts';
import { ErrorMessage } from '../components/ErrorMessage.tsx';
import { Loader } from '../components/Loader.tsx';
import { Pagination } from '../components/Pagination.tsx';
import { RepoList } from '../components/RepoList.tsx';
import { SearchForm } from '../components/SearchForm.tsx';
import { useSearchRepos } from '../hooks/useSearchRepos.ts';
import { queryKeys } from '../api/queryKeys.ts';
import { RefreshButton } from '../components/RefreshButton.tsx';

const MAX_RESULTS = 1000;

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get('q') ?? '';
  const pageParam = Number(searchParams.get('page'));
  const page = Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1;

  const { data, error, isLoading, isFetching, isError, refetch } = useSearchRepos(query, page);

  const totalPages = data ? Math.ceil(Math.min(data.total_count, MAX_RESULTS) / PER_PAGE) : 0;

  function handlePageChange(nextPage: number) {
    setSearchParams({ q: query, page: String(nextPage) });
  }

  return (
    <>
      <h2>Search repositories</h2>

      <SearchForm key={query} />

      {!query.trim() && <p>Enter a repository name to start</p>}

      {isLoading && <Loader />}

      {isFetching && !isLoading && <Loader text="Updating..." />}

      {isError && error && (
        <ErrorMessage error={error} onRetry={() => refetch()} isRetrying={isFetching} />
      )}

      {query.trim() && data?.items.length === 0 && <p>Nothing found</p>}

      {query.trim() && data && data.items.length > 0 && (
        <>
          {query.trim() && data && data.items.length > 0 && (
            <>
              <RefreshButton queryKey={queryKeys.search(query, page)} isRefreshing={isFetching} />

              <RepoList repositories={data.items} />

              {totalPages > 1 && (
                <Pagination page={page} totalPages={totalPages} onPageChange={handlePageChange} />
              )}
            </>
          )}

          <RepoList repositories={data.items} />

          {totalPages > 1 && (
            <Pagination page={page} totalPages={totalPages} onPageChange={handlePageChange} />
          )}
        </>
      )}
    </>
  );
}
