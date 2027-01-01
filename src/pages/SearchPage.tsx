import { useSearchParams } from 'react-router';
import { SearchForm } from '../components/SearchForm.tsx';
import { RepoList } from '../components/RepoList.tsx';
import { Pagination } from '../components/Pagination.tsx';
import { useSearchRepos } from '../hooks/useSearchRepos.ts';
import { PER_PAGE } from '../api/github.ts';

export function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get('q') ?? '';
  const pageParam = Number(searchParams.get('page'));
  const page = Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1;

  const { data, isLoading, isError } = useSearchRepos(query, page);

  const totalPages = data ? Math.min(Math.ceil(data.total_count / PER_PAGE), 100) : 0;

  function handlePageChange(nextPage: number) {
    setSearchParams({ q: query, page: String(nextPage) });
  }

  return (
    <>
      <h2>Search repositories</h2>

      <SearchForm key={query} />

      {isLoading && <p>Loading...</p>}

      {isError && <p>Something went wrong</p>}

      {query.trim() && data && (
        <>
          {data.items.length === 0 ? (
            <p>Nothing found</p>
          ) : (
            <>
              <RepoList repositories={data.items} />
              <Pagination page={page} totalPages={totalPages} onPageChange={handlePageChange} />
            </>
          )}
        </>
      )}
    </>
  );
}
