import { expect } from '@playwright/test';

export class BasePage {
    constructor(page) {
        this.page = page;
    }

    async navigateTo(url) {
        try {
            await this.page.goto(url);
        } catch (e) {
            throw new Error(
                `Failed to navigate to '${url}' due to error '${e?.message || e}'`,
                { cause: e }
            );
        }
    }

    async verifyUrl(expectedUrl) {
        try {
            await expect(this.page).toHaveURL(new RegExp(expectedUrl));
        } catch (e) {
            throw new Error(
                `Failed to verify URL '${expectedUrl}' due to error '${e?.message || e}'`,
                { cause: e }
            );
        }
    }
    
    async click(selector) {
        try {
            await this.page.click(selector);
        } catch (e) {
            throw new Error(
                `Failed to click on '${selector}' due to error '${e?.message || e}'`,
                { cause: e }
            );
        }
    }

    async fill(selector, text) {
        try {
            await this.page.fill(selector, text);
        } catch (e) {
            throw new Error(
                `Failed to fill '${selector}' with '${text}' due to error '${e?.message || e}'`,
                { cause: e }
            );
        }
    }

    async clear(selector) {
        try {
            await this.page.fill(selector, '');
        } catch (e) {
            throw new Error(
                `Failed to clear '${selector}' due to error '${e?.message || e}'`,
                { cause: e }
            );
        }
    }

    async getText(selector) {
        try {
            return await this.page.textContent(selector);
        } catch (e) {
            throw new Error(
                `Failed to get text from '${selector}' due to error '${e?.message || e}'`,
                { cause: e }
            );
        }
    }

    async elementToBeVisible(selector) {
        try {
            await expect(this.page.locator(selector)).toBeVisible();
        } catch (e) {
            throw new Error(
                `Failed to verify visible element '${selector}' due to error '${e?.message || e}'`,
                { cause: e }
            );
        }
    }

    /**
     * Select dropdown option by visible text or value
     * @param {string} locator - CSS or XPath selector for the <select> element
     * @param {string} optionText - Option visible text or value
     */
    async selectFromDropdown(locator, optionText) {
        try {
            const dropdown = this.page.locator(locator);
            await dropdown.waitFor({ state: 'visible', timeout: 5000 });

            // Try selecting by label first, then value
            const options = await dropdown.locator('option').allTextContents();
            const matchByLabel = options.find(o => o.trim() === optionText.trim());

            if (matchByLabel) {
                await dropdown.selectOption({ label: optionText.trim() });
            } else {
                await dropdown.selectOption({ value: optionText.trim() });
            }

            // Optional wait for UI update
            await this.page.waitForTimeout(500);
        } catch (e) {
            throw new Error(
                `Failed to select '${optionText}' from '${locator}' due to error '${e?.message || e}'`,
                { cause: e }
            );
        }
    }

}

// module.exports = { BasePage };
