const { test, expect } = require('../../src/fixtures/base.ts');
const users = require('../data/users.json');
const { LoginPage } = require('../../src/pages/LoginPage');
const { InventoryPage } = require('../../src/pages/InventoryPage');

test.describe('SauceDemo standard login', () => {
  test('standard user can log in successfully @smoke @critical', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await inventoryPage.expectLoaded();
  });
});
