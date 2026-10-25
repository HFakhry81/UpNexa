import { test, expect } from '@playwright/test';

test('About Us navigation opens the About page', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });

  const aboutLink = page.getByRole('link', { name: /عن الشركة|About Us/ }).first();
  await expect(aboutLink).toHaveAttribute('href', /about$/);
  await aboutLink.click();

  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('service links use the canonical company order', async ({ page }) => {
  await page.goto('/services', { waitUntil: 'domcontentloaded' });

  const serviceLinks = page.locator('main a[href^="/services/"]');
  await expect(serviceLinks).toHaveCount(5);
  await expect(serviceLinks.nth(0)).toHaveAttribute('href', '/services/infrastructure');
  await expect(serviceLinks.nth(1)).toHaveAttribute('href', '/services/cybersecurity');
  await expect(serviceLinks.nth(2)).toHaveAttribute('href', '/services/digital-transformation');
  await expect(serviceLinks.nth(3)).toHaveAttribute('href', '/services/smart-cities');
  await expect(serviceLinks.nth(4)).toHaveAttribute('href', '/services/training');
});
