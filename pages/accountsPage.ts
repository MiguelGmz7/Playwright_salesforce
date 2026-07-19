// pages/accountsPage.ts
import { Page } from '@playwright/test';
export class AccountsPage {
  constructor(private page: Page) {}
  async navigate() {
    const baseUrl = process.env.SALESFORCE_URL;
    await this.page.goto(`${baseUrl}/lightning/o/Account/list`);
    await this.page.waitForLoadState('networkidle');
  }
  async getAccountByName(name: string) {
    return this.page.getByRole('link', { name });
  }
  async clickAccount(name: string) {
    await this.page.getByRole('link', { name }).click();
    await this.page.waitForLoadState('networkidle');
  }
}