import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { searchRepos } from '../api/github.ts';
import { queryKeys } from '../api/queryKeys.ts';

export function useSearchRepos(query: string, page: number) {
  return useQuery({
    queryKey: queryKeys.search(query, page),
    queryFn: () => searchRepos(query, page),
    enabled: query.trim().length > 0,
    placeholderData: keepPreviousData,
  });
}
