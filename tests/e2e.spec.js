import { test, expect } from '@playwright/test';

test.describe('Namaa Association App', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000');
  });

  test('should display home page with logo', async ({ page }) => {
    await expect(page.locator('img[alt="شعار جمعية نماء الأهلية"]')).toBeVisible();
    await expect(page.locator('text=مرحباً بك في تطبيق جمعية نماء الأهلية')).toBeVisible();
  });

  test('should navigate to donors page', async ({ page }) => {
    await page.click('a:has-text("المتبرعون")');
    await expect(page.locator('text=إدارة المتبرعين')).toBeVisible();
  });

  test('should navigate to donations page', async ({ page }) => {
    await page.click('a:has-text("التبرعات")');
    await expect(page.locator('text=سجل التبرعات')).toBeVisible();
  });

  test('should navigate to messages page', async ({ page }) => {
    await page.click('a:has-text("الرسائل")');
    await expect(page.locator('text=قوالب الرسائل')).toBeVisible();
  });

  test('should navigate to reports page', async ({ page }) => {
    await page.click('a:has-text("التقارير")');
    await expect(page.locator('text=لوحة التقارير')).toBeVisible();
  });
});
