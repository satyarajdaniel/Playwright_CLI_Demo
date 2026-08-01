const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.goto('https://www.saucedemo.com');
  await page.locator('input[data-test="username"]').fill('standard_user');
  await page.locator('input[data-test="password"]').fill('secret_sauce');
  await page.getByRole('button', { name: /login/i }).click();
  await page.waitForURL('**/inventory.html');
  console.log('URL:', page.url());
  const body = await page.locator('body').textContent();
  console.log(body.slice(0, 2000));
  console.log('---');
  for (const selector of [
    'text=Products',
    'h3',
    '[data-test="inventory-container"]',
    '.inventory_list',
    '[data-test="inventory-list"]',
    '.inventory_item',
    'button'
  ]) {
    const count = await page.locator(selector).count();
    console.log(selector, count);
  }
  await browser.close();
})();
