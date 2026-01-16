import { Page } from "@playwright/test";

export const removeAllVideos = async (page: Page): Promise<void> => {
    await page.evaluate(() => {
      const videos = document.querySelectorAll('video');

      videos.forEach((video) => {
        // remove the video element
        video.remove();
      });
    });
  };