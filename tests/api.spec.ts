
import { test, expect } from '@playwright/test';

test.describe('SauceDemo API - Connectivity', () => {

  test('Verify application responds to HTTP request', async ({
    request,
  }) => {

    const response = await request.get(
      'https://www.saucedemo.com'
    );

    expect(response.status()).toBe(200);

    expect(response.ok()).toBeTruthy();

  });

});
