import { expect, test } from '@playwright/test';
import { stubGitHub } from './github-stub';

test('searches repositories and opens the second page', async ({ page }) => {
  await stubGitHub(page);
  await page.goto('/');

  await page.getByRole('searchbox').fill('react');
  await page.getByRole('button', { name: 'Search' }).click();

  await expect(page.getByRole('link', { name: 'react/page-1' })).toBeVisible();

  await page.getByRole('button', { name: 'Next' }).click();

  await expect(page.getByRole('link', { name: 'react/page-2' })).toBeVisible();

  await expect(page).toHaveURL(/page=2/u);
});
