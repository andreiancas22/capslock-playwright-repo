import { Page, expect } from '@playwright/test';
import { SELECTORS } from '../test-data/selectors';

export const clickShowMore = async (page: Page): Promise<void> => {
  const showMoreButton = page.locator(SELECTORS.showMoreButton).first();
  const isVisible = await showMoreButton.isVisible().catch(() => false);
  if (isVisible) {
    await showMoreButton.click();
  }
};

export const openReviewImage = async (page: Page): Promise<void> => {
  const reviewImages = page.locator(SELECTORS.reviewImage);
  const imageCount = await reviewImages.count();
  if (imageCount > 0) {
    await reviewImages.first().click();
    const closeButton = page.locator(SELECTORS.closeButton).first();
    const isCloseVisible = await closeButton.isVisible({ timeout: 2000 }).catch(() => false);
    if (isCloseVisible) {
      await closeButton.click();
    }
  }
};

export const waitForAllAssetsLoaded = async (page: Page): Promise<void> => {
  // Wait for network idle
  await page.waitForLoadState('load');
  
  // Wait for all images (including those in videos, backgrounds, etc.)
  await page.evaluate(() => {
    return Promise.all(
      Array.from(document.images).map((img) => {
        if (img.complete && img.naturalHeight !== 0) return Promise.resolve();
        return new Promise((resolve) => {
          const timeout = setTimeout(resolve, 5000);
          img.addEventListener('load', () => {
            clearTimeout(timeout);
            resolve(null);
          }, { once: true });
          img.addEventListener('error', () => {
            clearTimeout(timeout);
            resolve(null);
          }, { once: true });
        });
      })
    );
  });
  
  // Wait for videos to be ready
  await page.evaluate(() => {
    return Promise.all(
      Array.from(document.querySelectorAll('video')).map((video) => {
        if (video.readyState >= 2) return Promise.resolve();
        return new Promise((resolve) => {
          const timeout = setTimeout(resolve, 5000);
          video.addEventListener('loadeddata', () => {
            clearTimeout(timeout);
            resolve(null);
          }, { once: true });
          video.addEventListener('error', () => {
            clearTimeout(timeout);
            resolve(null);
          }, { once: true });
        });
      })
    );
  });
  
  // Wait for fonts
  await page.evaluate(async () => {
    if ('fonts' in document) {
      await (document as any).fonts.ready;
    }
  });
  
};