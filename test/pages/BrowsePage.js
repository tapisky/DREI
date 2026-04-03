const BasePage = require('./BasePage');

class BrowsePage extends BasePage {
    // Selectors
    get browseNavLink() {
        return $('[data-testid="nav-browse"]');
    }

    get propertyCards() {
        return $$('[data-testid^="property-card-"]');
    }

    getPropertyCardById(id) {
        return $(`[data-testid="property-card-${id}"]`);
    }

    // Methods
    async clickBrowse() {
        console.log('Step 3: Clicking Browse...');
        const link = await this.browseNavLink;
        
        if (link) {
            await link.click();
        } else {
            throw new Error('Browse link not found');
        }
    }

    async waitForBrowsePageLoad() {
        console.log('Waiting for browse page to load...');
        await this.waitUntilWithRetry(async () => {
            const url = await browser.getUrl();
            return url.includes('/browse');
        }, { timeout: 10000 });
        console.log('Navigated to browse page');
    }

    async waitForPropertyCards() {
        console.log('Waiting for property cards to load...');
        await this.waitUntilWithRetry(async () => {
            const cards = await this.propertyCards;
            return cards.length > 0;
        }, { timeout: 10000 });
        console.log('Property cards loaded');
    }

    async clickPropertyCard(propertyId = 1) {
        console.log(`Step 4: Clicking on property card ${propertyId}...`);
        
        await this.waitForPropertyCards();
        
        const card = await this.getPropertyCardById(propertyId);
        if (card) {
            await card.click();
        } else {
            throw new Error(`Property card ${propertyId} not found`);
        }
    }

    async getPropertyCardCount() {
        const cards = await this.propertyCards;
        return cards.length;
    }
}

module.exports = BrowsePage;
