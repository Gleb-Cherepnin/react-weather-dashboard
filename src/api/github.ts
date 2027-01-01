import type { RepositoryDetails, SearchReposResponse } from './types.ts';

const API_URL = 'https://api.github.com';

export const PER_PAGE = 10;

export class ApiError extends Error {
  readonly status: number;

  constructor(status: number) {
    super(`GitHub API error: ${status}`);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function request<T>(path: string): Promise<T> {
  const response = await fetch(`${API_URL}${path}`);

  if (!response.ok) {
    throw new ApiError(response.status);
  }

  return response.json();
}

export function searchRepos(query: string, page: number): Promise<SearchReposResponse> {
  const params = new URLSearchParams({
    q: query,
    page: String(page),
    per_page: String(PER_PAGE),
  });

  return request<SearchReposResponse>(`/search/repositories?${params.toString()}`);
}

export function getRepo(owner: string, repo: string): Promise<RepositoryDetails> {
  return request<RepositoryDetails>(
    `/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}`,
  );
}
