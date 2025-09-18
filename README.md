# Playwright Saucedemo Automation

A browser automation project using **Playwright + TypeScript** to demonstrate automated testing on the [Sauce Demo](https://www.saucedemo.com/) site.

## What This Project Does:

This automation performs the following test scenario:
1. Navigate to the Sauce Demo login page
2. Login with credentials (`standard_user` / `secret_sauce`)
3. Verify successful login and Products page display
4. Add the first product to the shopping cart
5. Verify cart badge shows `1` item

## Architecture:

The project follows best practices with:
- **Page Object Model (POM)** for maintainable test structure
- **Custom logger** with per-test logging
- **Logger Fixture:** automatically creates timestamped log files per test
- **Test artifacts** including screenshots, logs, and reports
- **TypeScript** for type safety and better IDE support

## Project Structure:

```
playwright-saucedemo/
├── config/
│   └── environment.ts          # Environment configuration
├── fixtures/
│   └── loggerFixture.ts        # Test fixture with logger
├── pages/
│   ├── LoginPage.ts            # Login page POM
│   └── ProductsPage.ts         # Products page POM
├── test-artifacts/
│   ├── artifacts/              # Playwright test artifacts (include test screenshots)
│   ├── logs/                   # Per-test logs
│   ├── reports/                # All test reports (HTML, JSON, Playwright)
│   │   ├── html-report/        # HTML test reports
│   │   ├── json-report/        # JSON test reports
│   │   └── playwright-report/  # Playwright test reports
├── tests/
│   └── saucedemo.spec.ts       # Main test script
├── utils/
│   └── logger.ts               # Winston logger utility
├── .env                        # Environment variables
├── .gitignore                  # Git ignore file
├── package.json                # Dependencies and scripts
├── playwright.config.ts        # Playwright configuration
└── tsconfig.json               # TypeScript configuration
```

## Quick Start:

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/tal-mat/playwright-saucedemo.git
   cd playwright-saucedemo
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

4. **Create environment file (optional):**
   ```bash
   # .env
   USER_NAME=standard_user
   USER_PASSWORD=secret_sauce
   BASE_URL=https://www.saucedemo.com
   ```

## Running Tests:

### Basic Commands

```bash
# Run specific test file
npx playwright test tests/saucedemo.spec.ts

# Run all tests
npx playwright test
```

## Test Reports & Artifacts:

All test artifacts are automatically saved to `test-artifacts/`:

**Screenshots:** `test-artifacts/artifacts/<test-folder>/test-finished-1.png`
- **Logs:** `test-artifacts/logs/`
- **HTML Reports:** `test-artifacts/reports/html-report/`
- **JSON Reports:** `test-artifacts/reports/json-report/`
- **Playwright Reports:** `test-artifacts/reports/playwright-report/`

### Example Artifacts from Test Run:

#### Screenshot
![Test Finished Screenshot](test-finished-screenshot-for-readme.png)