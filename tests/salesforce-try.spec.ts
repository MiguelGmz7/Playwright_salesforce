import { test, expect } from '@playwright/test';
import {SalesforceHelper} from './helpers/salesforce-jsforce';

test.beforeAll (async() => {
    const sf = new SalesforceHelper();
    await sf.login();
});

test('my salesforce test', async ({ page }) => {
  const sf = new SalesforceHelper();
  await sf.login();
  const result = await sf.query('SELECT Id, Name FROM Account');
  expect(result.totalSize).toBeGreaterThan(0);
});