const HomePage = require('../pages/HomePage');
const WalletConnectModal = require('../pages/WalletConnectModal');
const BrowsePage = require('../pages/BrowsePage');
const PropertyDetailPage = require('../pages/PropertyDetailPage');
const TransactionModal = require('../pages/TransactionModal');

describe('DREI Property Token Purchase Flow', () => {
    // Page Object instances
    let homePage;
    let walletConnectModal;
    let browsePage;
    let propertyDetailPage;
    let transactionModal;

    before(async () => {
        // Initialize page objects
        homePage = new HomePage();
        walletConnectModal = new WalletConnectModal();
        browsePage = new BrowsePage();
        propertyDetailPage = new PropertyDetailPage();
        transactionModal = new TransactionModal();

        // Load home page
        await homePage.load();
    });

    it('should complete a full token purchase flow', async () => {
        // Step 1: Verify we're on home page
        console.log('Step 1: On home page');

        // Step 2: Connect wallet
        console.log('Step 2: Connecting wallet...');
        try {
            await homePage.clickConnectWallet();
            
            // Wait for and click MetaMask
            await walletConnectModal.waitForMetaMaskBtn();
            await walletConnectModal.clickMetaMask();
            
            // Wait for Browse link to be ready after wallet connection
            await browsePage.waitUntilWithRetry(async () => {
                const link = await browsePage.browseNavLink;
                return link && (await link.isDisplayed());
            }, { timeout: 5000 });
        } catch (e) {
            console.log('Error during wallet connection:', e.message);
        }

        // Step 3: Navigate to Browse page
        await browsePage.clickBrowse();
        await browsePage.waitForBrowsePageLoad();

        // Step 4: Click on first property card
        await browsePage.clickPropertyCard(1);
        await propertyDetailPage.waitForPropertyDetailPageLoad();

        // Step 5: Click Buy Tokens button
        await propertyDetailPage.clickBuyTokens();
        await transactionModal.waitForModalOpen();

        // Step 6: Input tokens and confirm purchase
        await transactionModal.setTokenAmount(5);
        await transactionModal.waitConfirmBtnReady();
        await transactionModal.clickConfirmPurchase();

        // Step 7: Verify success message
        await transactionModal.waitForSuccessMessage();
        await transactionModal.verifySuccessMessage('Purchase Successful');
    });
});