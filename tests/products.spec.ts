
import { test } from '../fixtures/testFixtures';

test.describe('SauceDemo - Product Tests', () => {

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.navigate();
    await loginPage.login('standard_user', 'secret_sauce');
  });

  test('Verify products page is displayed', {
    tag: ['@smoke', '@regression'],
  }, async ({ productsPage }) => {
    await productsPage.verifyProductsPage();
  });

  test('Verify user can add product to cart', {
    tag: ['@smoke', '@regression'],
  }, async ({ productsPage }) => {
    await productsPage.addProductToCart('Sauce Labs Backpack');

    await productsPage.verifyCartCount('1');
  });

  test('Verify user can view product in shopping cart', {
    tag: '@regression',
  }, async ({ productsPage, cartPage }) => {
    await productsPage.addProductToCart('Sauce Labs Backpack');

    await productsPage.openCart();

    await cartPage.verifyCartPage();

    await cartPage.verifyProductInCart('Sauce Labs Backpack');
  });

});
