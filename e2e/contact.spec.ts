import { test, expect } from '@playwright/test';

test('Test contact form submission and Supabase integration', async ({ page }) => {
  // فتح الموقع المحلي
  await page.goto('/');

  // ملء بيانات نموذج الاتصال
  await page.fill('#name', 'E2E Tester');
  await page.fill('#email', 'tester@upnexa.com');
  await page.fill('#message', 'This is an automated E2E test message.');

  // الضغط على زر الإرسال
  await page.click('button[type="submit"]');

  // التحقق من ظهور رسالة النجاح
  const successMessage = page.locator('text=Thank you');
  await expect(successMessage).toBeVisible({ timeout: 10000 });
});