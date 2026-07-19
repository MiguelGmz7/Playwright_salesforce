# Playwright Salesforce Testing

This project provides a complete setup for automated testing of Salesforce applications using Playwright.

## Running with Docker / Podman

The easiest way to run the tests without installing Node.js or browsers locally is to use the included container setup.

### 1. Create your `.env` file

```env
SALESFORCE_URL=https://login.salesforce.com
SALESFORCE_USERNAME=your-username@example.com
SALESFORCE_PASSWORD=your-password
SALESFORCE_SECURITY_TOKEN=your-security-token
```

### 2. Build the image

```bash
# Docker
docker build -t playwright-salesforce .

# Podman
podman build -t playwright-salesforce .
```

### 3. Run the tests

```bash
# Docker
docker run --rm --env-file .env playwright-salesforce

# Podman
podman run --rm --env-file .env playwright-salesforce
```

**Save reports to your host machine:**

```bash
# Docker
docker run --rm --env-file .env \
  -v ./test-results:/app/test-results \
  -v ./playwright-report:/app/playwright-report \
  playwright-salesforce

# Podman (add :Z for SELinux relabelling on Fedora/RHEL)
podman run --rm --env-file .env \
  --userns=keep-id \
  -v ./test-results:/app/test-results:Z \
  -v ./playwright-report:/app/playwright-report:Z \
  playwright-salesforce
```

**Run a specific suite:**

```bash
docker run --rm --env-file .env playwright-salesforce npm run test:salesforce
podman run --rm --env-file .env playwright-salesforce npm run test:salesforce
```

**Using docker compose / podman compose:**

```bash
docker compose run --rm playwright
# or
podman compose run --rm playwright
```

> The default command runs Chromium only (`--project=chromium`). Override the `command` in [`docker-compose.yml`](docker-compose.yml) to add more browsers.

---

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- A Salesforce account (production or sandbox)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Salesforce Credentials

1. Copy the `.env.example` file to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Edit the `.env` file and add your Salesforce credentials:
   ```env
   SALESFORCE_URL=https://login.salesforce.com  # or https://test.salesforce.com for sandbox
   SALESFORCE_USERNAME=your-username@example.com
   SALESFORCE_PASSWORD=your-password
   SALESFORCE_SECURITY_TOKEN=your-security-token  # Optional, if required by your org
   ```

### 3. Get Your Salesforce Security Token (if needed)

If your Salesforce org requires a security token:

1. Log in to Salesforce
2. Go to **Setup** → **Personal Setup** → **My Personal Information** → **Reset My Security Token**
3. Click **Reset Security Token**
4. Check your email for the new security token
5. Add it to your `.env` file

**Note:** When using a security token, Playwright will automatically append it to your password during login.

## Running Tests

### Run all tests
```bash
npm test
```

### Run only Salesforce tests
```bash
npm run test:salesforce
```

### Run tests in headed mode (see browser)
```bash
npm run test:headed
```

### Run tests in debug mode
```bash
npm run test:debug
```

### Run tests in UI mode (interactive)
```bash
npm run test:ui
```

### View test report
```bash
npm run report
```

### Generate test code (Playwright Codegen)
```bash
npm run codegen
```

## Project Structure

```
playwright_salesforce/
├── tests/
│   ├── helpers/
│   │   └── salesforce-auth.ts      # Authentication helper functions
│   ├── example.spec.ts              # Original example test
│   └── salesforce-login.spec.ts     # Salesforce login tests
├── .env                             # Your credentials (not in git)
├── .env.example                     # Template for credentials
├── .gitignore                       # Git ignore file
├── package.json                     # Project dependencies
├── playwright.config.ts             # Playwright configuration
└── README.md                        # This file
```

## Authentication Helper Functions

The `tests/helpers/salesforce-auth.ts` file provides the following functions:

### `loginToSalesforce(page, credentials)`
Logs into Salesforce with the provided credentials.

```typescript
import { loginToSalesforce, getSalesforceCredentials } from './helpers/salesforce-auth';

const credentials = getSalesforceCredentials();
await loginToSalesforce(page, credentials);
```

### `getSalesforceCredentials()`
Retrieves Salesforce credentials from environment variables.

### `logoutFromSalesforce(page)`
Logs out from Salesforce.

### `isLoggedIn(page)`
Checks if the user is currently logged in.

## Example Test

```typescript
import { test, expect } from '@playwright/test';
import { loginToSalesforce, getSalesforceCredentials } from './helpers/salesforce-auth';

test('Navigate to Accounts', async ({ page }) => {
  // Login
  const credentials = getSalesforceCredentials();
  await loginToSalesforce(page, credentials);

  // Your test logic here
  // ...
});
```

## Troubleshooting

### Login Issues

1. **Invalid credentials error**: Verify your username and password in `.env`
2. **Security token required**: Add `SALESFORCE_SECURITY_TOKEN` to your `.env` file
3. **Timeout during login**: Increase timeout in `salesforce-auth.ts` or check your network connection

### Common Errors

- **"SALESFORCE_USERNAME and SALESFORCE_PASSWORD must be set"**: Make sure your `.env` file exists and contains the required variables
- **Login page not loading**: Check if `SALESFORCE_URL` is correct (use `https://test.salesforce.com` for sandbox)
- **Element not found**: Salesforce UI may have changed; update selectors in the test files

## Best Practices

1. **Never commit `.env` file**: It contains sensitive credentials
2. **Use page objects**: For complex tests, consider implementing the Page Object Model
3. **Handle waits properly**: Use `waitForSelector` and `waitForLoadState` for dynamic content
4. **Take screenshots**: Capture screenshots on failures for debugging
5. **Use descriptive test names**: Make it clear what each test is verifying

## Additional Resources

- [Playwright Documentation](https://playwright.dev/)
- [Salesforce Developer Documentation](https://developer.salesforce.com/)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)

## License

ISC