
import { test, expect } from '@playwright/test';
import { env } from '../../utils/env';

test.describe('SauceDemo API - Connectivity', () => {
  test('Verify application responds to HTTP request', async ({ request }) => {
    const response = await request.get(env.baseURL);

    expect(response.status()).toBe(200);
    expect(response.ok()).toBeTruthy();
  });
});
