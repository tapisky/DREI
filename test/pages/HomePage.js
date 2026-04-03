const BasePage = require('./BasePage');

class HomePage extends BasePage {
    // Selectors
    get connectWalletBtn() {
        return $('[data-testid="connect-wallet-btn"]');
    }

    get pageTitle() {
        return browser.getTitle();
    }

    // Methods
    async load() {
        console.log('Navigating to home page...');
        await browser.url('/');
        await this.waitPageLoaded();
    }

    async waitPageLoaded() {
        console.log('Waiting for page to load...');
        await this.waitUntilWithRetry(async () => {
            const title = await this.pageTitle;
            console.log('Current title:', title);
            return title.includes('DeFi Real Estate');
        }, { timeout: 60000, maxRetries: 2 });
        console.log('Home page loaded successfully');
    }

    async clickConnectWallet() {
        console.log('Clicking Connect Wallet button...');
        const btn = await this.connectWalletBtn;
        if (btn) {
            await btn.click();
            console.log('Found Connect Wallet button, clicked');
        } else {
            throw new Error('Connect Wallet button not found');
        }
    }

    async isConnectWalletBtnDisplayed() {
        const btn = await this.connectWalletBtn;
        return btn && (await btn.isDisplayed());
    }
}

module.exports = HomePage;
