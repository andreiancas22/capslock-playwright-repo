import { test, expect } from '@playwright/test';
import playwright from 'playwright';

test.describe('lighthouse audit', () => {
  test('performance audit for performance, accessibility, best practices and seo for desktop', async ({ browserName }) => {
    test.skip(browserName !== 'chromium', 'This test only runs on Chromium');

    // Dynamic import for ES Module
    const { playAudit } = await import('playwright-lighthouse');

    const browser = await playwright['chromium'].launch({
      args: ['--remote-debugging-port=9222'],
    });
    const page = await browser.newPage();
    await page.goto('/');

    await playAudit({
      page: page,
      thresholds: {
        performance: 80,
        accessibility: 90,
        'best-practices': 90,
        seo: 90,
      },
      port: 9222,
    });

    await browser.close();
  });
});