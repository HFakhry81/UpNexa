import { test, expect } from '@playwright/test';

test('Fanni deep link survives a direct load and refresh', async ({ page }) => {
  await page.goto('/products/fanni', { waitUntil: 'domcontentloaded' });

  await expect(page.getByText('لماذا تختار فني؟')).toBeVisible();

  const apkLink = page.getByRole('link', { name: /fanni\.apk/i });
  await expect(apkLink).toBeVisible();
  await expect(apkLink).toHaveAttribute('href', /\.apk$/);

  await expect(
    page.getByRole('link', { name: /app\.upnexa-eg\.com/i }),
  ).toBeVisible();

  await page.reload({ waitUntil: 'domcontentloaded' });

  await expect(page.getByText('لماذا تختار فني؟')).toBeVisible();
  await expect(page).toHaveURL(/\/products\/fanni\/?$/);
});
