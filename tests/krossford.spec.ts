import { test, expect } from '@playwright/test';

test('Krossford homepage khulti hai', async ({ page }) => {
  test.setTimeout(60000);
  await page.goto('http://localhost:3000', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await expect(page).toHaveTitle(/Krossford/);
});

test('Retail flow - Cow Leather product dikhta hai', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await expect(page.getByText('Cow Leather').first()).toBeVisible();
});

test('Wholesale MOQ info dikhti hai', async ({ page }) => {
  await page.goto('http://localhost:3000');
  await expect(page.getByText(/Wholesale/i).first()).toBeVisible();
});
