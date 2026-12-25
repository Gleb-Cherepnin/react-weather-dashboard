import { expect, test } from '@playwright/test';
import { testProducts } from '../src/test/products';

test.beforeEach(async ({ page }) => {
  await page.route('https://fakestoreapi.com/products', (route) =>
    route.fulfill({ json: testProducts }),
  );
  await page.goto('/');
});

test('switches the theme', async ({ page }) => {
  const html = page.locator('html');

  await expect(html).toHaveAttribute('data-theme', 'dark');

  await page.getByRole('switch', { name: 'Dark theme' }).click();

  await expect(html).toHaveAttribute('data-theme', 'light');
});
