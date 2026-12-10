import { test, expect } from '@playwright/test';

test.describe('SauceDemo - Smoke Tests', () => {
  test('Verify login page is accessible', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/Swag Labs/);
    await expect(page.getByPlaceholder('Username')).toBeVisible();
    await expect(page.getByPlaceholder('Password')).toBeVisible();
    await expect(
      page.getByRole('button', { name: 'Login' })
    ).toBeVisible();
  });
});
