const { BasePage } = require('./BasePage');

class LoginPage extends BasePage {
  constructor(page) {
    super(page);
  }

  async goto() {
    await this.page.goto('https://www.saucedemo.com');
    await this.waitForReady();
  }

  get usernameInput() {
    return this.page.getByRole('textbox', { name: /username/i });
  }

  get passwordInput() {
    return this.page.getByRole('textbox', { name: /password/i });
  }

  get loginButton() {
    return this.page.getByRole('button', { name: /login/i });
  }

  async login(username, password) {
    await this.usernameInput.waitFor({ state: 'visible' });
    await this.usernameInput.fill(username);
    await this.passwordInput.waitFor({ state: 'visible' });
    await this.passwordInput.fill(password);
    await this.loginButton.waitFor({ state: 'visible' });
    await this.loginButton.click();
  }
}

module.exports = { LoginPage };
