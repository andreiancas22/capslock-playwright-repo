import { test, expect } from '@playwright/test';
import { SELECTORS } from '../test-data/selectors';
import { EMAIL, NAME, PHONE_NUMBER, ZIP_CODE_NA, ZIP_CODE_VALID } from '../test-data/constants';
import { fillForm } from '../helpers/form';

test.describe('form validation', () => {    
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('form validation - service available', async ({ page }) => {
        await fillForm(page, ZIP_CODE_VALID, NAME, EMAIL, PHONE_NUMBER, SELECTORS.firstFormContainer);

        // verify thank you message and best price message
        await expect(page.getByRole('heading')).toContainText('Thank you!');
        await expect(page.locator('b')).toContainText('We will be calling within the next 10 minutes to confirm your estimate and ensure you get the best price!');
    });

    test('form validation - service not available', async ({ page }) => {
        await page.locator(SELECTORS.firstFormContainer).getByRole('textbox', { name: 'Enter ZIP Code' }).fill(ZIP_CODE_NA);
        await page.locator(SELECTORS.firstFormContainer).getByRole('button', { name: 'Next ' }).click();
        await page.locator(SELECTORS.firstFormContainer).getByRole('textbox', { name: 'Email Address' }).fill(EMAIL);
        await page.locator(SELECTORS.firstFormContainer).getByRole('button', { name: 'Submit' }).click();
        await expect(page.locator(SELECTORS.firstFormContainer)).toContainText('Thank you for your interest, we will contact you when our service becomes available in your area!');
    });

    test('second form validation with service available', async ({ page }) => {
        await fillForm(page, ZIP_CODE_VALID, NAME, EMAIL, PHONE_NUMBER, SELECTORS.secondFormContainer);

        // verify thank you message and best price message
        await expect(page.getByRole('heading')).toContainText('Thank you!');
        await expect(page.locator('b')).toContainText('We will be calling within the next 10 minutes to confirm your estimate and ensure you get the best price!');
    });
});