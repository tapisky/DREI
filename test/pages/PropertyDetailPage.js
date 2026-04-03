const BasePage = require('./BasePage');

class PropertyDetailPage extends BasePage {
    // Selectors
    get buyTokensBtn() {
        return $('[data-testid="buy-tokens-btn"]');
    }

    // Methods
    async waitForPropertyDetailPageLoad() {
        console.log('Waiting for property detail page to load...');
        await this.waitUntilWithRetry(async () => {
            const url = await browser.getUrl();
            return url.includes('/property/');
        }, { timeout: 10000 });
        console.log('Navigated to property detail page');
    }

    async clickBuyTokens() {
        console.log('Step 5: Clicking Buy Tokens button...');
        const btn = await this.buyTokensBtn;
        
        if (btn) {
            await btn.click();
            console.log('Clicked Buy Tokens button');
        } else {
            throw new Error('Buy Tokens button not found');
        }
    }

    async waitBuyTokensBtnReady() {
        await this.waitUntilWithRetry(async () => {
            const btn = await this.buyTokensBtn;
            return btn && (await btn.isDisplayed());
        }, { timeout: 5000 });
    }

    async isBuyTokensBtnVisible() {
        const btn = await this.buyTokensBtn;
        return btn && (await btn.isDisplayed());
    }
}

module.exports = PropertyDetailPage;
