import { test, expect } from '../../fixtures/custom-test';
import { syncListingsWithRetry } from '../../helpers/common-helpers';

test('Verifies clear and sync functions for LEO components in Settings',
  { tag: '@smoke' },
  async ({ page, baseURL }, testInfo) => {
    testInfo.setTimeout(360000);

   // Navigate directly to the home page using the baseURL
   await page.goto(baseURL, { waitUntil: 'networkidle' });
   await page.waitForSelector('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3', { state: 'visible' });

  /*-----CLEAR / SYNC COUPONS-----*/
  // Use left nav to go to SETTINGS > Coupons > Clear Coupons
  await page.locator('css=.fa-wrench').click();
  await page.locator('css=.active > .items > .item:nth-child(4)').click();
  await expect(page.locator('css=.active > .titleSection > h2')).toHaveText('Coupons');
  
  // Click "Clear Coupons" link, and wait for the "Offers have been cleared" text to be visible
  await page.locator('xpath=//a[contains(text(),"Clear Coupons")]').click();
  await expect(page.locator('css=.navRender')).toHaveText('Offers have been cleared');

  // Use left nav to go to SETTINGS > Coupons > Sync Coupons
  await page.locator('css=.fa-wrench').click();
  await page.locator('css=.active > .items > .item:nth-child(4)').click();

  // Click "Sync Coupons" link, and wait for the sync output element to be present
  await page.locator('xpath=//a[contains(text(),"Sync Coupons")]').click();
  await page.waitForSelector('css=pre');

  /*-----SYNC DTN ADS-----*/
  // Use left nav to go to SETTINGS > DTN > Sync Ads
  await page.locator('css=.item:nth-child(6) > .primaryLabel').click();
  await page.locator('css=.active > .items > .item:nth-child(6)').click();
  await expect(page.locator('css=.active > .titleSection > h2')).toHaveText('DTN');

  // Click the "Sync Ads" link and wait for the sync output element to be present
  await page.locator('xpath=//a[contains(text(),"Sync Ads")]').click();
  await page.waitForSelector('css=pre');

  /*-----CLEAR / SYNC EVENTS-----*/
  // Use left nav to go to SETTINGS > Events > Clear Events
  await page.locator('css=.fa-wrench').click();
  await page.locator('css=.active > .items > .item:nth-child(7)').click();
  await expect(page.locator('css=.active > .titleSection > h2')).toHaveText('Events');

  // Click the "Clear Events" link
  await page.locator('xpath=//a[contains(text(),"Clear Events")]').click();

  // Pause for 60 seconds
  // await page.waitForTimeout(60000);

  // Wait for the "Events have been cleared" text to be visible
  await expect(page.locator('css=.navRender')).toHaveText('Events have been cleared');

 // Use left nav to go to SETTINGS > Events > Sync Events
  await page.locator('css=.fa-wrench').click();
  await page.locator('css=.active > .items > .item:nth-child(7)').click();

  // Click the "Sync Events" link and wait for the sync output element to be present
  await page.locator('xpath=//a[contains(text(),"Sync Events")]').click();
  await page.waitForSelector('css=pre');

  /*-----CLEAR / SYNC LISTINGS-----*/
  // Use left nav to go to SETTINGS > Listings > Clear Listings
  await page.locator('css=.fa-wrench').click();
  await page.locator('css=.active > .items > .item:nth-child(9)').click();
  await expect(page.locator('css=.active > .titleSection > h2')).toHaveText('Listings');

  // Click the "Clear Listings" link and wait for the "Listings have been cleared" text to be visible
  await page.locator('xpath=//a[contains(text(),"Clear Listings")]').click();
  await expect(page.locator('css=.navRender')).toHaveText('Listings have been cleared');

  // Use left nav to go to SETTINGS > Listings > Sync Listings
  // await page.locator('css=.primaryNav > .item:nth-child(6)').click();
  // await page.locator('css=.active > .items > .item:nth-child(9)').click();

// Click the "Sync Listings" link and handle retry logic
await syncListingsWithRetry(page);

});
