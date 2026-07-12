import { test, expect } from '@playwright/test';

import { loginToSalesforce, getSalesforceCredentials, logoutFromSalesforce } from './helpers/salesforce-auth';

test.describe('Salesforce Login Tests', () => {
  test('should successfully login to Salesforce', async ({ page }) => {
    // Get credentials from environment variables
    const credentials = getSalesforceCredentials();

    // Login to Salesforce
    await loginToSalesforce(page, credentials);

    // Verify we're logged in by checking for Lightning Experience elements
    await expect(page).toHaveURL(/.*lightning\.force\.com.*|.*salesforce\.com\/home.*/);

    // Wait for the page to be fully loaded
    await page.waitForLoadState('networkidle');

    // Verify we can see the app launcher or navigation bar
    const appLauncher = page.locator('.slds-icon-waffle, button[title*="App Launcher"]');
    await expect(appLauncher).toBeVisible({ timeout: 10000 });

    // Take a screenshot for verification
    await page.screenshot({ path: 'test-results/salesforce-logged-in.png' });

    // Logout
    await logoutFromSalesforce(page);
  });

  test('should navigate to Accounts in Salesforce', async ({ page }) => {
    // Get credentials and login
    const credentials = getSalesforceCredentials();
    await loginToSalesforce(page, credentials);

    // Wait for page to load
    await page.waitForLoadState('networkidle');

    // Click on App Launcher
    const appLauncher = page.locator('.slds-icon-waffle, button[title*="App Launcher"]').first();
    await appLauncher.click();

    // Search for Accounts
    const searchBox = page.locator('input[placeholder*="Search apps"]').first();
    await searchBox.fill('Accounts');
    await page.waitForTimeout(1000); // Wait for search results

    // Click on Accounts
    const accountsLink = page.locator('a[title="Accounts"], one-app-launcher-menu-item:has-text("Accounts")').first();
    await accountsLink.click();

    // Wait for Accounts page to load
    await page.waitForURL(/.*Account.*/, { timeout: 15000 });

    // Verify we're on the Accounts page
    await expect(page).toHaveURL(/.*Account.*/);

    // Take a screenshot
    await page.screenshot({ path: 'test-results/salesforce-accounts-page.png' });

    // Logout
    await logoutFromSalesforce(page);
  });

  test('should handle invalid credentials gracefully', async ({ page }) => {
    const invalidCredentials = {
      username: 'invalid@example.com',
      password: 'wrongpassword',
      loginUrl: process.env.SALESFORCE_URL || 'https://login.salesforce.com',
    };

    // Navigate to login page
    await page.goto(invalidCredentials.loginUrl);

    // Fill in invalid credentials
    await page.fill('#username', invalidCredentials.username);
    await page.fill('#password', invalidCredentials.password);

    // Click login
    await page.click('#Login');

    // Wait for error message
    await page.waitForSelector('#error', { timeout: 10000 });

    // Verify error message is displayed
    const errorMessage = page.locator('#error');
    await expect(errorMessage).toBeVisible();

    // Take a screenshot of the error
    await page.screenshot({ path: 'test-results/salesforce-login-error.png' });
  });
});

// Made with Bob
