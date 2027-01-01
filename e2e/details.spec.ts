import { expect, test } from '@playwright/test';
import { stubGitHub } from './github-stub';

test('opens cached details without a new request', async ({ page }) => {
  const requests = await stubGitHub(page);

  await page.goto('/?q=react');

  await page.getByRole('link', { name: 'react/page-1' }).click();

  await expect(page.getByText('MIT License')).toBeVisible();

  await page.getByRole('link', { name: /back to search/iu }).click();

  await expect(page.getByRole('link', { name: 'react/page-1' })).toBeVisible();

  await page.getByRole('link', { name: 'react/page-1' }).click();

  await expect(page.getByText('MIT License')).toBeVisible();

  expect(requests).toHaveLength(2);
});

test('refreshes details manually', async ({ page }) => {
  const requests = await stubGitHub(page);

  await page.goto('/repos/facebook/react');

  await expect(page.getByText('MIT License')).toBeVisible();

  await page.getByRole('button', { name: 'Refresh' }).click();

  await expect.poll(() => requests.length).toBe(2);
});
