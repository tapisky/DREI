# Selenium/WebdriverIO Test Architecture for DREI

## Overview
This document summarizes the automated test architecture created for the DREI DeFi real estate application using WebdriverIO, Mocha, and a Page Object Model design.

## Key Features
- WebdriverIO test runner with ChromeDriver
- `test/specs/buyTokenFlow.test.js` implements the full end-to-end token purchase flow
- Page Object Model (POM) using reusable page classes
- Common `waitUntilWithRetry` helper centralized in `test/pages/BasePage.js`
- `data-testid` selectors added throughout the application for stable element targeting
- Explicit waits instead of hard-coded delays
- Retry mechanism for transient UI timing issues

## Folder Structure
- `test/pages/`
  - `BasePage.js` - shared helper logic and retry wait function
  - `HomePage.js` - home page interactions
  - `WalletConnectModal.js` - wallet connection modal interactions
  - `BrowsePage.js` - browse page navigation and property selection
  - `PropertyDetailPage.js` - property detail page interactions
  - `TransactionModal.js` - transaction modal handling
- `test/specs/`
  - `buyTokenFlow.test.js` - purchase flow test case

## BasePage
`test/pages/BasePage.js` defines the common helper:
- `waitUntilWithRetry(condition, options)`
  - `timeout` per attempt
  - `maxRetries`
  - `retryDelay`
  - logs retry attempts
  - throws the last error after retries

Benefits:
- Single shared implementation
- Consistent reliable wait behavior across page objects
- Easier maintenance and debugging

## Page Objects
Each page object extends `BasePage` and exposes:
- element selectors using `data-testid`
- action methods for page interactions
- helper and verification methods

### HomePage
- `load()` navigates to `/`
- `waitPageLoaded()` waits for title includes `DeFi Real Estate`
- `clickConnectWallet()` clicks the connect wallet button

### WalletConnectModal
- waits for wallet options to appear
- clicks `MetaMask` or `WalletConnect`

### BrowsePage
- clicks the browse navigation link
- waits for `/browse` page URL
- waits for property cards to load
- selects a property card by ID

### PropertyDetailPage
- waits for `/property/` detail page URL
- clicks the buy token button
- verifies button visibility

### TransactionModal
- waits for modal open and input visibility
- sets token amount
- waits for confirm button
- clicks confirm purchase
- waits for and verifies success message

## Application Changes
To support robust automation, the following `data-testid` attributes were added:
- `data-testid="connect-wallet-btn"`
- `data-testid="nav-browse"`
- `data-testid="wallet-option-metamask"`
- `data-testid="wallet-option-walletconnect"`
- `data-testid="property-card-{id}"`
- `data-testid="buy-tokens-btn"`
- `data-testid="token-amount-input"`
- `data-testid="confirm-purchase-btn"`
- `data-testid="purchase-success-message"`

Also, UI components were updated to pass `data-testid` through props where needed.

## Test Flow
The POM-based test flow currently covers:
1. Load home page
2. Connect wallet via MetaMask
3. Navigate to Browse page
4. Open first property detail
5. Click Buy Tokens
6. Enter token amount and confirm purchase
7. Assert success message appears

## Best Practices Applied
- Use `data-testid` for stable element selection
- Avoid `browser.pause()` in favor of `waitUntil` with retries
- Centralize shared utilities in a base page class
- Keep test steps readable and maintainable
- Ensure tests depend on the app server already running on `http://localhost:3000`

## Notes
- This design minimizes test brittleness caused by styling or DOM changes
- `waitUntilWithRetry` handles intermittent rendering delays and keeps tests resilient
- The current suite is intentionally scoped to the token purchase happy path
- Additional scenarios can be added by extending page objects and writing new specs
