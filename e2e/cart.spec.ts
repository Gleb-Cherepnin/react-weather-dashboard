import { expect, test } from '@playwright/test';
import type { Page } from '@playwright/test';
import { testProducts } from '../src/test/products';

test.beforeEach(async ({ page }) => {
  await page.route('https://fakestoreapi.com/products', (route) =>
    route.fulfill({ json: testProducts }),
  );
  await page.goto('/');
});

async function addBackpack(page: Page) {
  const card = page.getByRole('article').filter({ hasText: 'Backpack' });
  await card.getByRole('button', { name: 'Add to cart' }).click();
}

test('adds a product to the cart', async ({ page }) => {
  await addBackpack(page);

  const summary = page.getByRole('complementary', { name: 'Cart summary' });

  await expect(summary).toContainText('1 items');
  await expect(summary).toContainText('$10.50');
});

test('changes the quantity', async ({ page }) => {
  await addBackpack(page);

  await page.getByRole('link', { name: 'Open cart' }).click();
  await page.getByRole('button', { name: 'Increase quantity' }).click();

  const summary = page.getByRole('complementary', { name: 'Cart summary' });

  await expect(summary).toContainText('2 items');
  await expect(summary).toContainText('$21.00');
});

test('keeps the cart after navigation and reload', async ({ page }) => {
  await addBackpack(page);

  await page.getByRole('link', { name: 'Open cart' }).click();

  await expect(page).toHaveURL('/cart');
  await expect(page.getByRole('heading', { name: 'Backpack' })).toBeVisible();

  await page.reload();

  await expect(page.getByRole('heading', { name: 'Backpack' })).toBeVisible();
  await expect(page.getByRole('complementary', { name: 'Cart summary' })).toContainText('1 items');
});
