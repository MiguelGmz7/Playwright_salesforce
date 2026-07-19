// pages/loginPage.ts
import { Page } from '@playwright/test';
export class LoginPage {
  constructor(private page: Page) {}
  async login() {
    const baseUrl = process.env.SALESFORCE_URL;
    await this.page.goto(`${baseUrl}`);
    await this.page.fill('#username', process.env.SALESFORCE_USERNAME!);
    await this.page.fill('#password', process.env.SALESFORCE_PASSWORD!);
    await this.page.click('#Login');
    await this.page.waitForURL('**/lightning/**', { timeout: 15000 });
  }
}