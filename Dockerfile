# ─────────────────────────────────────────────────────────────────────────────
# Playwright Salesforce test runner
# Base image: official Playwright image — includes Node.js + all browser deps.
# Docs: https://playwright.dev/docs/docker
# ─────────────────────────────────────────────────────────────────────────────
FROM mcr.microsoft.com/playwright:v1.61.1-noble

# Set working directory inside the container
WORKDIR /app

# Copy dependency manifests first (layer cache optimisation)
COPY package.json package-lock.json ./

# Install Node dependencies (no browser download needed — already in the image)
RUN npm ci

# Copy the rest of the source code
COPY . .

# ─── Environment variables ────────────────────────────────────────────────────
# Pass real values via --env or an .env file at runtime.
# Example: docker run --env-file .env playwright-salesforce
ENV CI=true
ENV SALESFORCE_USERNAME=""
ENV SALESFORCE_PASSWORD=""
ENV SALESFORCE_URL=""
ENV SALESFORCE_SECURITY_TOKEN=""

# ─── Output directories ───────────────────────────────────────────────────────
# Create the directories that Playwright writes reports/screenshots into so
# they exist even when the volume is not mounted.
RUN mkdir -p test-results playwright-report

# ─── Default command ──────────────────────────────────────────────────────────
# Run all tests (chromium only in CI to keep the image lean).
# Override at runtime:  docker run ... npm run test:salesforce
CMD ["npx", "playwright", "test", "--project=chromium"]
