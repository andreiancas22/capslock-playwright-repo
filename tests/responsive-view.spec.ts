import { test, expect } from '@playwright/test';
import { removeAllVideos } from '../helpers/video';
import { waitForAllAssetsLoaded } from '../helpers/page-helpers';

test.describe('responsive view', () => {
	test('validate mobile viewport ui and estimate button is visible', async ({
		page,
	}) => {
		// Mobile viewport (375x667 - iPhone SE)
		await page.setViewportSize({ width: 375, height: 667 });
		await page.goto('/');
		await waitForAllAssetsLoaded(page);
		await removeAllVideos(page);

		await expect(page).toHaveScreenshot();
		await expect(page.getByRole('button', { name: 'Estimate Your Cost' })).toBeVisible();
	})

	test('validate desktop viewport ui', async ({
		page,
	}) => {
		// Desktop viewport (1920x1080)
		await page.setViewportSize({ width: 1920, height: 1080 });
		await page.goto('/');
		await waitForAllAssetsLoaded(page);
		await removeAllVideos(page);
		await expect(page).toHaveScreenshot();
	});
});
