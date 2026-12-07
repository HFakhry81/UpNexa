import { test, expect } from '@playwright/test';

test('Test contact form submission and Supabase integration', async ({ page }) => {
  await page.route('**/rest/v1/contact_messages*', async (route) => {
    await route.fulfill({
      status: 201,
      contentType: 'application/json',
      body: '[]',
    });
  });

  await page.goto('/contact', { waitUntil: 'domcontentloaded' });

  const form = page.locator('form');
  await expect(form).toBeVisible({ timeout: 30_000 });

  await form.locator('input[type="text"]').first().fill('E2E Tester');
  await form.locator('input[type="email"]').fill('tester@upnexa.com');
  await form.locator('textarea').fill('This is an automated E2E test message.');

  await form.locator('button[type="submit"]').click();

  const successMessage = page.getByText(/Thank you|شكرا/);
  await expect(successMessage).toBeVisible({ timeout: 15_000 });
});
