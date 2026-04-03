const BasePage = require('./BasePage');

class WalletConnectModal extends BasePage {
    // Selectors
    get metaMaskBtn() {
        return $('[data-testid="wallet-option-metamask"]');
    }

    get walletConnectBtn() {
        return $('[data-testid="wallet-option-walletconnect"]');
    }

    // Methods
    async waitForMetaMaskBtn() {
        console.log('Waiting for wallet modal to appear...');
        await this.waitUntilWithRetry(async () => {
            const btn = await this.metaMaskBtn;
            return btn && (await btn.isDisplayed());
        }, { timeout: 5000 });
    }

    async clickMetaMask() {
        console.log('Clicking MetaMask button...');
        const btn = await this.metaMaskBtn;
        if (btn) {
            await btn.click();
            console.log('Found MetaMask button, clicked');
        } else {
            throw new Error('MetaMask button not found');
        }
    }

    async clickWalletConnect() {
        console.log('Clicking WalletConnect button...');
        const btn = await this.walletConnectBtn;
        if (btn) {
            await btn.click();
            console.log('Found WalletConnect button, clicked');
        } else {
            throw new Error('WalletConnect button not found');
        }
    }

    async isMetaMaskBtnDisplayed() {
        const btn = await this.metaMaskBtn;
        return btn && (await btn.isDisplayed());
    }
}

module.exports = WalletConnectModal;
