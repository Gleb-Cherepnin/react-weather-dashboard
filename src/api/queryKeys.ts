export const queryKeys = {
  search: (query: string, page: number) => ['repositories', 'search', query, page] as const,

  repo: (owner: string, repo: string) => ['repositories', 'repo', owner, repo] as const,
};
