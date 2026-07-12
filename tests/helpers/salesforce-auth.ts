

// import { Page } from '@playwright/test';

// export interface SalesforceCredentials {
//   username: string;
//   password: string;
//   securityToken?: string;
//   loginUrl: string;
// }

// /**
//  * Authenticates to Salesforce using username and password
//  * @param page - Playwright page object
//  * @param credentials - Salesforce credentials
//  * @returns Promise that resolves when authentication is complete
//  */
// export async function loginToSalesforce(
//   page: Page,
//   credentials: SalesforceCredentials
// ): Promise<void> {
//   // Navigate to Salesforce login page
//   await page.goto(credentials.loginUrl);

//   // Wait for login form to be visible
//   await page.waitForSelector('#username', { timeout: 10000 });

//   // Fill in username
//   await page.fill('#username', credentials.username);

//   // Fill in password (append security token if provided)
//   //const passwordValue = credentials.securityToken
//   //  ? `${credentials.password}${credentials.securityToken}`
//   //  : credentials.password;
//   const passwordValue = credentials.password
//   await page.fill('#password', passwordValue);

//   // Click login button
//   await page.click('#Login');

//   // Wait for navigation to complete and verify we're logged in
//   // This waits for either the home page or setup page to load
//   await page.waitForURL(/.*lightning\.force\.com.*|.*salesforce\.com\/home.*/, {
//     timeout: 30000,
//   });

//   // Optional: Wait for the app to fully load
//   await page.waitForLoadState('networkidle');
// }

// /**
//  * Gets Salesforce credentials from environment variables
//  * @returns SalesforceCredentials object
//  * @throws Error if required environment variables are not set
//  */
// export function getSalesforceCredentials(): SalesforceCredentials {
//   const username = 'auto.bot@test.com' //process.env.SALESFORCE_USERNAME;
//   const password = 'TCY-bhb*bmh7bet@epf'//process.env.SALESFORCE_PASSWORD;
//   const loginUrl = 'https://mindful-bear-vtecar-dev-ed.trailblaze.lightning.force.com/'//process.env.SALESFORCE_URL;
//   const securityToken = 'YK2c6uekWK5aQP3V8GoptUHpu'//process.env.SALESFORCE_SECURITY_TOKEN;

//   if (!username || !password) {
//     throw new Error(
//       'SALESFORCE_USERNAME and SALESFORCE_PASSWORD must be set in .env file'
//     );
//   }

//   return {
//     username,
//     password,
//     securityToken,
//     loginUrl,
//   };
// }

// /**
//  * Logs out from Salesforce
//  * @param page - Playwright page object
//  */
// export async function logoutFromSalesforce(page: Page): Promise<void> {
//   try {
//     // Click on user profile menu
//     await page.click('.slds-avatar');
    
//     // Wait for menu to appear and click logout
//     await page.click('a[title="Log Out"]');
    
//     // Wait for logout to complete
//     await page.waitForURL(/.*login\.salesforce\.com.*|.*test\.salesforce\.com.*/, {
//       timeout: 10000,
//     });
//   } catch (error) {
//     console.warn('Logout failed or already logged out:', error);
//   }
// }

// /**
//  * Checks if user is currently logged in to Salesforce
//  * @param page - Playwright page object
//  * @returns true if logged in, false otherwise
//  */
// export async function isLoggedIn(page: Page): Promise<boolean> {
//   try {
//     // Check if we're on a Salesforce Lightning page
//     const url = page.url();
//     return url.includes('lightning.force.com') || url.includes('salesforce.com/home');
//   } catch {
//     return false;
//   }
// }

// // Made with Bob
