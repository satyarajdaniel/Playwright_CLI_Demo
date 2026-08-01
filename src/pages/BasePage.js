class BasePage {
  constructor(page) {
    this.page = page;
  }

  async waitForReady() {
    await this.page.waitForLoadState('domcontentloaded');
  }
}

module.exports = { BasePage };
