/**
 * Base Page class for all page objects
 * Contains common functionality shared across all pages
 */
class BasePage {
    /**
     * Helper function for resilient waits with retry mechanism
     * @param {Function} condition - Async function that returns true when condition is met
     * @param {Object} options - Configuration options
     * @param {number} options.timeout - Timeout for each wait attempt (default: 5000ms)
     * @param {number} options.maxRetries - Maximum number of retry attempts (default: 3)
     * @param {number} options.retryDelay - Delay between retry attempts (default: 500ms)
     * @returns {Promise<boolean>} - Returns true if condition is met
     * @throws {Error} - Throws the last error if all retries fail
     */
    waitUntilWithRetry = async (condition, options = {}) => {
        const { timeout = 5000, maxRetries = 3, retryDelay = 500 } = options;
        let lastError;
        
        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                await browser.waitUntil(condition, { timeout });
                return true;
            } catch (error) {
                lastError = error;
                if (attempt < maxRetries) {
                    console.log(`waitUntil attempt ${attempt}/${maxRetries} failed, retrying after ${retryDelay}ms...`);
                    await browser.pause(retryDelay);
                }
            }
        }
        throw lastError;
    };
}

module.exports = BasePage;
