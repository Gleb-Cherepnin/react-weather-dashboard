import { expect, test } from '@playwright/test';
import { stubGitHub } from './github-stub';

test('shows a loader while the request is pending', async ({ page }) => {
  await stubGitHub(page, { delay: 1000 });

  await page.goto('/?q=react');

  await expect(page.getByText('Loading...')).toBeVisible();

  await expect(page.getByRole('link', { name: 'react/page-1' })).toBeVisible();
});

test('explains a server error', async ({ page }) => {
  await stubGitHub(page, { status: 500 });

  await page.goto('/?q=react');

  await expect(page.getByRole('alert')).toContainText('GitHub is unavailable');
});

test('explains a rate limit error', async ({ page }) => {
  await stubGitHub(page, { status: 403 });

  await page.goto('/?q=react');

  await expect(page.getByRole('alert')).toContainText('GitHub API rate limit exceeded');
});
