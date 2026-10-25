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

  await page.locator('form input[type="text"]').first().fill('E2E Tester');
  await page.locator('form input[type="email"]').fill('tester@upnexa.com');
  await page.locator('form textarea').fill('This is an automated E2E test message.');

  await page.click('button[type="submit"]');

  const successMessage = page.getByText(/Thank you|شكراً/);
  await expect(successMessage).toBeVisible({ timeout: 10000 });
});