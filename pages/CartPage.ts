import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly cartTitle: Locator;
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    super(page);

    this.cartTitle = page.getByText('Your Cart', { exact: true });
    this.checkoutButton = page.getByRole('button', {
      name: 'Checkout',
    });
  }

  async verifyCartPage(): Promise<void> {
    await expect(this.cartTitle).toBeVisible();
  }

  async verifyProductInCart(productName: string): Promise<void> {
    await expect(
      this.page.locator('.cart_item')
        .filter({ hasText: productName })
    ).toBeVisible();
  }

  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
