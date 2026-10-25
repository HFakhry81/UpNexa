import { test, expect } from '@playwright/test';

test('Fanni deep link survives a direct load and refresh', async ({ page }) => {
  await page.goto('/products/fanni', { waitUntil: 'domcontentloaded' });

  await expect(page.getByText('لماذا تختار فني؟')).toBeVisible();
  await expect(page.getByRole('link', { name: /App Store/i })).toBeVisible();
  await expect(page.getByRole('link', { name: /Google Play/i })).toBeVisible();

  await page.reload({ waitUntil: 'domcontentloaded' });

  await expect(page.getByText('لماذا تختار فني؟')).toBeVisible();
  await expect(page).toHaveURL(/\/products\/fanni\/?$/);
});