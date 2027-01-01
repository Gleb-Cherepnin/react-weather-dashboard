import { useQuery } from '@tanstack/react-query';
import { getRepo } from '../api/github.ts';
import { queryKeys } from '../api/queryKeys.ts';

export function useRepo(owner: string, repo: string) {
  return useQuery({
    queryKey: queryKeys.repo(owner, repo),
    queryFn: () => getRepo(owner, repo),
    enabled: owner.trim().length > 0 && repo.trim().length > 0,
  });
}
