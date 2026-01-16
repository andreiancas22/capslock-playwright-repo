import { test, expect } from '@playwright/test';
import { fillForm } from '../helpers/form';
import { SELECTORS } from '../test-data/selectors';
import { EMAIL, NAME, PHONE_NUMBER, ZIP_CODE_VALID } from '../test-data/constants';

test.describe('secure data', () => {
  test('validate secure data transmission', async ({
    page,
    browserName,
  }) => {
    // skip this test for non-Chromium browsers no need to run x3 each time
    test.skip(browserName !== 'chromium', 'This test only runs on Chromium');
    await page.goto('/');
    
    let requestPayload: any = null;
    let requestUrl = '';
    let responseStatus = 0;
    let responseBody: any = null;
    
    // Capture request payload and response when API call is made
    page.on('request', async (request) => {
      if (request.url().includes('https://test-qa.capslock.global/test-task/handle-form')) {
        requestUrl = request.url();
        const postData = request.postData();
        if (postData) {
          // Parse URL-encoded form data
          const params = new URLSearchParams(postData);
          requestPayload = Object.fromEntries(params.entries());
        }
      }
    });
    
    page.on('response', async (response) => {
      if (response.url().includes('https://test-qa.capslock.global/test-task/handle-form')) {
        responseStatus = response.status();
        try {
          responseBody = await response.json();
        } catch (error) {
          const text = await response.text();
          try {
            responseBody = JSON.parse(text);
          } catch (e) {
            responseBody = { error: 'Failed to parse response body', text };
          }
        }
      }
    });
    
    // Set up response promise to wait for the API call
    const responsePromise = page.waitForResponse(
      (response) => response.url().includes('https://test-qa.capslock.global/test-task/handle-form')
    );

    // Fill form which should trigger the API request
    await fillForm(page, ZIP_CODE_VALID, NAME, EMAIL, PHONE_NUMBER, SELECTORS.firstFormContainer);
    
    await responsePromise;

    // Validate HTTPS, status and body
    expect(requestUrl).toMatch(/^https:/i);
    expect(responseStatus).toBe(200);
    expect(responseBody).toEqual({ status: 'success' });
    
    // Validate form data values match what was submitted
    expect(requestPayload.zipCode).toBe(ZIP_CODE_VALID);
    expect(requestPayload.email).toBe(EMAIL);
    expect(requestPayload.name).toBe(NAME);
    expect(requestPayload.phone).toBe(PHONE_NUMBER);
  });
});