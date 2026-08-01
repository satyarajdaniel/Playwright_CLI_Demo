const { expect } = require('@playwright/test');
const { BasePage } = require('./BasePage');

class InventoryPage extends BasePage {
  constructor(page) {
    super(page);
  }

  get heading() {
    return this.page.getByText('Products');
  }

  get productList() {
    return this.page.locator('[data-test="inventory-container"]');
  }

  async expectLoaded() {
    await expect(this.heading).toBeVisible();
    await expect(this.productList).toBeVisible();
  }
}

module.exports = { InventoryPage };
