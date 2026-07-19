// tests/salesforce-try.spec.ts
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { AccountsPage } from '../pages/accountsPage';
test('navigate to accounts', async ({ page }) => {
  // Login
  const loginPage = new LoginPage(page);
  await loginPage.login();
  // Navigate to Accounts
  const accountsPage = new AccountsPage(page);
  await accountsPage.navigate();
  // Verify
  await expect(page).toHaveTitle(/Accounts/);
});