# WebdriverIO Test Setup for DREI

This directory contains automated browser tests for the DREI DeFi Real Estate application using WebdriverIO and Selenium.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Install WebdriverIO and browser driver dependencies if not already installed:
```bash
npm install --save-dev @wdio/cli @wdio/local-runner @wdio/mocha-framework @wdio/spec-reporter @wdio/sync chromedriver webdriverio
```

3. Make sure you have Chrome browser installed (tests run on Chrome by default)

4. Start the development server:
```bash
npm run prepare
```
This will start both the backend server and frontend client in parallel.

## Webdriver / ChromeDriver Setup
- If Chromedriver is not already installed by npm, install it globally or locally:
```bash
npm install --save-dev chromedriver
```
- Confirm Chrome version matches the Chromedriver version.
- If you need a different browser, update `wdio.conf.js` capabilities accordingly.
- If tests fail to start because the driver is missing, run:
```bash
npx wdio config
```
and reconfigure the project with Chrome.

## Running Tests

### Run all tests:
```bash
npm test
```

### Run tests in watch mode:
```bash
npm run test:watch
```

### Run specific test file:
```bash
npx wdio run wdio.conf.js --spec test/specs/buyTokenFlow.test.js
```

## Test Structure

```
test/
├── pages/                       # Page Object Model (POM) classes
│   ├── BasePage.js              # Base class with common functionality and retry mechanisms
│   ├── HomePage.js              # Home page selectors and methods
│   ├── BrowsePage.js            # Browse properties page selectors and methods
│   ├── PropertyDetailPage.js    # Property detail page selectors and methods
│   ├── TransactionModal.js      # Transaction modal selectors and methods
│   └── WalletConnectModal.js    # Wallet connection modal selectors and methods
├── specs/
│   └── buyTokenFlow.test.js     # Token purchase flow tests
├── selenium.md                  # Selenium/WebdriverIO documentation
├── wdio.conf.js                 # WebdriverIO configuration
└── wdio.shared.conf.js          # Shared configuration
```

### Page Object Model (POM)

The `pages/` directory contains Page Object Model classes that encapsulate page elements and interactions:

- **BasePage.js**: Abstract base class providing common utilities
  - `waitUntilWithRetry()`: Helper function for resilient waits with configurable retries
  - Common selectors and methods shared across all page objects

- **HomePage.js**: Home page interactions
  - Connect wallet button selector
  - Page navigation and load verification

- **BrowsePage.js**: Properties browse page
  - Property listing selectors
  - Browsing and filtering interactions

- **PropertyDetailPage.js**: Individual property details
  - Property information selectors 
  - Buy button and property actions

- **TransactionModal.js**: Transaction confirmation modal
  - Modal selectors
  - Transaction submission and confirmation

- **WalletConnectModal.js**: Wallet connection interface
  - Wallet selection buttons
  - Connection flow interactions

Each page class extends `BasePage` and encapsulates selectors and methods specific to that page/component.

## Test Scenarios

### Buy Token Flow Test (`buyTokenFlow.test.js`)

1. **Complete Purchase Flow**: Tests the full end-to-end token purchase process
   - Navigate to browse page
   - Select a property
   - Verify property details
   - Click buy button
   - Complete transaction in modal
   - Verify success/failure handling

2. **Wallet Connection**: Tests behavior when wallet is not connected
   - Verifies "Connect Wallet" button text
   - Checks wallet connection messaging

3. **Property Availability**: Tests different property states
   - Available properties (buy button enabled)
   - Sold out properties (buy button disabled)

## Configuration

- **Browser**: Chrome (default)
- **Base URL**: http://localhost:3000 (Vite dev server)
- **Timeouts**: 10 seconds for element waits, 60 seconds for test timeouts
- **Retries**: 1 retry for failed spec files

## Custom Commands

- `browser.waitForText(selector, text, timeout)`: Wait for element to contain specific text

## Test Data

Tests use mock data from the application. For real blockchain testing, you would need:
- Connected wallet (MetaMask, etc.)
- Test ETH on the network
- Smart contract deployments

## Debugging

- Test logs are output to console
- Screenshots can be captured on failures (configure in wdio.conf.js)
- Browser dev tools can be accessed during test runs

## CI/CD Integration

To run in CI/CD:
1. Install Chrome in your CI environment
2. Use headless mode by adding `--headless` to capabilities
3. Set up proper base URL for your staging/production environment

## Troubleshooting

- **Chrome not found**: Install Chrome browser or configure different browser in capabilities
- **Port conflicts**: Ensure dev server is running on port 3000
- **Element not found**: Check selectors and wait conditions
- **Timeouts**: Increase timeout values in configuration if needed