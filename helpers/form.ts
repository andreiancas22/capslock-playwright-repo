import { Page } from "@playwright/test";

export const fillForm = async (page: Page, zipCode: string, name: string, email: string, phone: string, formContainer: string) => {
    const INTERESTS = ['Independence', 'Safety', 'Therapy', 'Other'];
    // zip code
    await page.locator(formContainer).getByRole('textbox', { name: 'Enter ZIP Code' }).fill(zipCode);
    await page.locator(formContainer).getByRole('button', { name: 'Next ' }).click();
    
    // check all interests
    for (const interest of INTERESTS) {
        await page.locator(formContainer).getByText(interest).click();
    }

    await page.locator(formContainer).getByRole('button', { name: 'Next ' }).click();
    await page.locator(formContainer).getByText('Rental Property').click();
    await page.locator(formContainer).getByRole('button', { name: 'Next ' }).click();

    // contact information
    await page.locator(formContainer).getByRole('textbox', { name: 'Enter Your Name' }).fill(name);
    await page.locator(formContainer).getByRole('textbox', { name: 'Enter Your Email' }).fill(email);
    await page.locator(formContainer).getByRole('button', { name: 'Go To Estimate' }).click();
    await page.locator(formContainer).getByRole('textbox', { name: '(XXX)XXX-XXXX' }).fill(phone);
    await page.locator(formContainer).getByRole('button', { name: 'Submit Your Request' }).click();
}