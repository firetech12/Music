import { test, expect } from '@playwright/test';

test('music player loads and displays track list', async ({ page }) => {
  await page.goto('http://localhost:5173');

  // Check for the header
  await expect(page.locator('h1')).toContainText('VibePlayer');

  // Check for the track list
  await expect(page.locator('h2').first()).toContainText('Your Library');

  // Check for specific songs
  await expect(page.locator('text=SoundHelix Song 1').first()).toBeVisible();
  await expect(page.locator('text=SoundHelix Song 2').first()).toBeVisible();
  await expect(page.locator('text=SoundHelix Song 3').first()).toBeVisible();

  // Check for playback controls
  await expect(page.locator('footer button')).toHaveCount(3); // skipBack, play/pause, skipForward

  // Check for download link
  const downloadLink = page.locator('a[title="Download Track"]');
  await expect(downloadLink).toBeVisible();
  await expect(downloadLink).toHaveAttribute('href', /.*\.mp3/);

  // Take a screenshot
  await page.screenshot({ path: 'screenshot.png', fullPage: true });
});
