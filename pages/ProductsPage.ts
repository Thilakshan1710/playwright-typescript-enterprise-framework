
import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  readonly pageTitle: Locator;
  readonly shoppingCart: Locator;
  readonly cartBadge: Locator;

  constructor(page: Page) {
    super(page);

    this.pageTitle = page.getByText('Products', { exact: true });
    this.shoppingCart = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
  }

  async verifyProductsPage(): Promise<void> {
    await expect(this.pageTitle).toBeVisible();
  }

  async addProductToCart(productName: string): Promise<void> {
    const product = this.page.locator('.inventory_item')
      .filter({ hasText: productName });

    await product.getByRole('button', {
      name: 'Add to cart',
    }).click();
  }

  async openCart(): Promise<void> {
    await this.shoppingCart.click();
  }

  async verifyCartCount(count: string): Promise<void> {
    await expect(this.cartBadge).toHaveText(count);
  }
}
