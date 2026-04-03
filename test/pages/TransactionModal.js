const BasePage = require('./BasePage');

class TransactionModal extends BasePage {
    // Selectors
    get tokenAmountInput() {
        return $('[data-testid="token-amount-input"]');
    }

    get confirmPurchaseBtn() {
        return $('[data-testid="confirm-purchase-btn"]');
    }

    get successMessage() {
        return $('[data-testid="purchase-success-message"]');
    }

    get successHeading() {
        return $('h4');
    }

    // Methods
    async waitForModalOpen() {
        console.log('Waiting for transaction modal to open...');
        await this.waitUntilWithRetry(async () => {
            const input = await this.tokenAmountInput;
            return input && (await input.isDisplayed());
        }, { timeout: 5000 });
        console.log('Transaction modal opened');
    }

    async setTokenAmount(amount = 5) {
        console.log(`Step 6: Entering ${amount} tokens...`);
        
        const input = await this.tokenAmountInput;
        
        if (input) {
            await input.setValue(amount.toString());
            console.log(`Set token amount to ${amount}`);
        } else {
            console.log('Token input not found, trying fallback method');
            const inputs = await $$('input[type="number"]');
            if (inputs.length > 0) {
                await inputs[0].setValue(amount.toString());
            } else {
                throw new Error('Token input field not found');
            }
        }
    }

    async waitConfirmBtnReady() {
        console.log('Waiting for Confirm Purchase button to be ready...');
        await this.waitUntilWithRetry(async () => {
            const btn = await this.confirmPurchaseBtn;
            return btn && (await btn.isDisplayed());
        }, { timeout: 5000 });
    }

    async clickConfirmPurchase() {
        console.log('Clicking Confirm Purchase button...');
        const btn = await this.confirmPurchaseBtn;
        
        if (btn) {
            await btn.click();
            console.log('Clicked Confirm Purchase button');
        } else {
            throw new Error('Confirm Purchase button not found');
        }
    }

    async waitForSuccessMessage() {
        console.log('Step 7: Waiting for transaction completion message...');
        
        await this.waitUntilWithRetry(async () => {
            try {
                const msg = await this.successMessage;
                if (!msg) return false;
                const text = await msg.getText();
                return text.includes('Purchase Successful');
            } catch (e) {
                return false;
            }
        }, { timeout: 15000 });
        
        console.log('Transaction completed successfully!');
    }

    async getSuccessMessageText() {
        const heading = await this.successHeading;
        return await heading.getText();
    }

    async verifySuccessMessage(expectedText = 'Purchase Successful') {
        const text = await this.getSuccessMessageText();
        expect(text).toContain(expectedText);
        console.log('Test passed! Full token purchase flow completed.');
    }
}

module.exports = TransactionModal;
