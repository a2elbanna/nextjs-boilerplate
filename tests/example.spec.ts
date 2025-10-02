import { test, expect } from '@playwright/test';

test('homepage has "Get started by editing" text', async ({ page }) => {
  await page.goto('http://localhost:3000/');
  await expect(page.locator('text=Get started by editing')).toBeVisible();
});