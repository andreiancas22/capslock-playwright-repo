import { test, expect } from '@playwright/test';
import { EMAIL, NAME, PHONE_NUMBER, ZIP_CODE_VALID } from '../test-data/constants';
import { monitorNetworkRequests } from '../helpers/network';
import { fillForm } from '../helpers/form';
import { SELECTORS } from '../test-data/selectors';
import { clickShowMore, openReviewImage } from '../helpers/page-helpers';

test('All assets are loaded correctly and no API requests are failing', async ({
  page,
  browserName
}) => {
    // skip this test for non-Chromium browsers no need to run x3 each time
    test.skip(browserName !== 'chromium', 'This test only runs on Chromium');
	
    const { allRequests, failedRequests } = monitorNetworkRequests(page);

    await page.goto('/');
    await fillForm(page, ZIP_CODE_VALID, NAME, EMAIL, PHONE_NUMBER, SELECTORS.firstFormContainer);
	
	// go back to home page from /thankyou page
    await page.goto('/');
    await clickShowMore(page);
    await openReviewImage(page);

	
    const invalidStatusCodes = allRequests.filter(
      (req) => req.status < 200 || req.status >= 400
    );

    expect(invalidStatusCodes.length).toBe(0);
    expect(failedRequests.length).toBe(0);
});
