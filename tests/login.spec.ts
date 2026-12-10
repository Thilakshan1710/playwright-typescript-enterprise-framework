
import { test, expect } from '../fixtures/testFixtures';
import users from '../test-data/users.json';

test.describe('SauceDemo - Login Tests',  () => {

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate();
  });

 test('Verify successful login with valid credentials', {
  tag: ['@smoke', '@regression'],
}, async ({ loginPage, page }) => {
    await loginPage.login(
      users.validUser.username,
      users.validUser.password
    );

    await expect(page).toHaveURL(/inventory.html/);
  });

  test('Verify login with invalid credentials', {
    tag: '@regression',
  }, async ({ loginPage }) => {
    await loginPage.login(
      users.invalidUser.username,
      users.invalidUser.password
    );

    await loginPage.verifyLoginError(
      'Username and password do not match'
    );
  });

  test('Verify locked out user cannot login', {
    tag: '@regression',
  }, async ({ loginPage }) => {
    await loginPage.login(
      users.lockedUser.username,
      users.lockedUser.password
    );

    await loginPage.verifyLoginError(
      'Sorry, this user has been locked out'
    );
  });

});
