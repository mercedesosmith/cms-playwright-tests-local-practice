import { Page, expect } from '@playwright/test';

/**
 * Common helper functions for the most frequent patterns in tests
 * These are the patterns that appear across multiple test files
 */

// Helper for the common pattern: go home -> verify dashboard
export async function navigateHome(page: Page, baseURL: string) {
    await page.goto(baseURL, { waitUntil: 'networkidle' });
    // Wait for any element that indicates the page loaded
    await page.waitForSelector('#sv-cms-dashboard', { state: 'visible' });
}

// Helper function for sync listings with retry logic
export async function syncListingsWithRetry(page: Page, maxRetries = 2) {
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      // Use left nav to go to SETTINGS > Listings > Sync Listings
      await page.locator('css=.primaryNav > .item:nth-child(6)').click();
      await page.locator('css=.active > .items > .item:nth-child(9)').click();
      await page.locator('xpath=//a[contains(text(),"Sync Listings")]').click();
  
      // Wait up to 2 minutes for either the on-screen sync output or a 504 timeout response
      const result = await Promise.race([
        page.getByText('errors No Updates').waitFor({ timeout: 120000 }).then(() => 'noErrors'),
        page.waitForResponse(
          response =>
            response.url().includes('/nav/ajax/settings/listings/sync/') &&
            response.text().then(body => body.includes('504 Gateway Time-out')),
          { timeout: 120000 }
        ).then(() => '504')
      ]);
  
      if (result === 'noErrors') {
        // Success, continue on
        return;
      } else if (result === '504' && attempt < maxRetries) {
        // Got 504, wait 1 minute for the sync to finish and retry
        await page.waitForTimeout(60000);
        continue;
      } else if (result === '504' && attempt === maxRetries) {
        // Final failure, throw to fail the test
        throw new Error('Sync Listings took longer than 3 minutes, error may have occurred');
      }
    }
  }