import { http, HttpResponse } from 'msw';
import type { Repository, RepositoryDetails } from '../api/types.ts';

export const SEARCH_URL = 'https://api.github.com/search/repositories';
export const REPO_URL = 'https://api.github.com/repos/:owner/:repo';

export function createRepository(id: number, fullName: string): Repository {
  const [login = '', name = ''] = fullName.split('/');

  return {
    id,
    name,
    full_name: fullName,
    description: `Description of ${name}`,
    language: 'TypeScript',
    stargazers_count: 100,
    owner: { login, avatar_url: 'https://example.com/avatar.png' },
  };
}

export function createDetails(fullName: string): RepositoryDetails {
  return {
    ...createRepository(1, fullName),
    subscribers_count: 42,
    license: { name: 'MIT License' },
    forks_count: 7,
    open_issues_count: 3,
    topics: ['ui', 'library'],
    html_url: `https://github.com/${fullName}`,
    created_at: '2020-01-01T00:00:00Z',
  };
}

export const handlers = [
  http.get(SEARCH_URL, ({ request }) => {
    const params = new URL(request.url).searchParams;
    const query = params.get('q') ?? '';
    const page = Number(params.get('page'));

    return HttpResponse.json({
      total_count: 25,
      incomplete_results: false,
      items: [createRepository(page, `${query}/page-${page}`)],
    });
  }),

  http.get(REPO_URL, ({ params }) =>
    HttpResponse.json(createDetails(`${String(params.owner)}/${String(params.repo)}`)),
  ),
];
