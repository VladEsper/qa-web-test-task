import { Page, Locator } from '@playwright/test';
import { BasePage } from './basePage';

export class LoginPage extends BasePage {
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly enterButton: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('input[id="loginform-username"]');
    this.passwordInput = page.locator('input[id="loginform-password"]');
    this.loginButton = page.locator('button[type="submit"]');
    this.errorMessage = page.locator('.error-message');
    this.enterButton = page.locator('#navbarNav').locator('a').filter({ hasText: 'Вход' });
  }

  async login(username: string, password: string): Promise<void> {
    await this.enterButton.click();
    await this.page.waitForTimeout(1000);
    await this.usernameInput.click();
    await this.page.keyboard.type(username);
    await this.passwordInput.click();
    await this.page.keyboard.type(password);    
    await this.loginButton.click();
  }
}