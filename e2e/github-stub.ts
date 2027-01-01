import type { Page } from '@playwright/test';

interface StubOptions {
  status?: number;
  delay?: number;
}

function createRepository(id: number, fullName: string) {
  const [login, name] = fullName.split('/');

  return {
    id,
    name,
    full_name: fullName,
    description: 'Stub repository',
    language: 'TypeScript',
    stargazers_count: 100,
    owner: { login, avatar_url: '' },
    subscribers_count: 42,
    license: { name: 'MIT License' },
    forks_count: 7,
    open_issues_count: 3,
    topics: ['ui'],
    html_url: `https://github.com/${fullName}`,
    created_at: '2020-01-01T00:00:00Z',
  };
}

export async function stubGitHub(page: Page, { status = 200, delay = 0 }: StubOptions = {}) {
  const requests: string[] = [];

  await page.route('https://api.github.com/**', async (route) => {
    const url = new URL(route.request().url());
    requests.push(url.href);

    if (delay > 0) {
      await new Promise((resolve) => setTimeout(resolve, delay));
    }

    if (status !== 200) {
      await route.fulfill({ status, json: { message: 'Stub error' } });
      return;
    }

    if (url.pathname === '/search/repositories') {
      const query = url.searchParams.get('q') ?? '';
      const currentPage = Number(url.searchParams.get('page'));

      await route.fulfill({
        json: {
          total_count: 25,
          incomplete_results: false,
          items: [createRepository(currentPage, `${query}/page-${currentPage}`)],
        },
      });
      return;
    }

    await route.fulfill({
      json: createRepository(1, url.pathname.replace('/repos/', '')),
    });
  });

  return requests;
}
