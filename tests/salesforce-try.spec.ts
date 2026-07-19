import { test, expect } from '@playwright/test';
import {SalesforceHelper} from './helpers/salesforce-jsforce';
import * as dotenv from 'dotenv';
import { fileURLToPath } from 'node:url';

test.beforeEach (async() => {
    const sf = new SalesforceHelper();
    await sf.login();
});

test.describe('Salesforce Initial Tests', () => {
    test('Salesforce connection successfully', async ({ page }) => {
        const sf = new SalesforceHelper();
        await sf.login();

        const result = await sf.query('SELECT Id, Name FROM Account');
        expect(result.totalSize).toBeGreaterThan(0);
    });
    
    test('Navigate to Accounts in Salesforce', async ({ page }) => {
        const sf = new SalesforceHelper();
        await sf.login();

        await page.waitForLoadState('networkidle');

        const baseUrl = process.env.SALESFORCE_URL
        await page.goto(`${baseUrl}/lightning/o/Account/list`);

        await page.getByRole('textbox', { name: 'Username' }).fill('auto.bot@test.com');
        await page.getByRole('textbox', { name: 'Password' }).fill('TCY-bhb*bmh7bet@epf');
        await page.getByRole('button', { name: 'Log In' }).click();

    });

    test('Creation of Account with Salesforce API', async ({ page }) => {
        // After sf.login(), jsforce gives you an access token + instance URL
        const sf = new SalesforceHelper();
        await sf.login();

        const accessToken = sf.conn.accessToken;
        const instanceUrl = sf.conn.instanceUrl;

        // Inject a frontdoor.jsp URL — this logs you into the UI using the API token
        await page.goto(`${instanceUrl}/secur/frontdoor.jsp?sid=${accessToken}&retURL=/lightning/page/home`);
        await page.waitForLoadState('networkidle');
    });
});
