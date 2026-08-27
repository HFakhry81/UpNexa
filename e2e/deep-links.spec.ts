import { test, expect } from '@playwright/test';

test('Fanni deep link survives a direct load and refresh', async ({ page }) => {
  await page.goto('/products/fanni');

  await expect(page.getByText('لماذا تختار فني؟')).toBeVisible();
  await expect(page.getByRole('link', { name: 'دخول منصة الويب' })).toHaveAttribute(
    'href',
    'https://app.upnexa-eg.com/login',
  );

  await page.reload();

  await expect(page.getByText('لماذا تختار فني؟')).toBeVisible();
});