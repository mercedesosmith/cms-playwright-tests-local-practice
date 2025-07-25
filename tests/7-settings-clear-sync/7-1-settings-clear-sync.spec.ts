import { test, expect } from '../../fixtures/custom-test';

test('Verifies clear and sync functions for LEO components in Settings',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {
  
  // Increase timeout to 180 seconds
  test.setTimeout(180000); 

  // Navigate directly to the home page using the baseURL
  await page.goto(baseURL, { waitUntil: 'networkidle' });

  // Wait for the home page to load and the "Tasks" heading to be visible
  await page.waitForSelector('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3', { state: 'visible' });

  // Click the wrench icon
  await page.locator('css=.fa-wrench').click();

  // Click the fourth item in the navigation
  await page.locator('css=.active > .items > .item:nth-child(4)').click();

  // Wait for the "Coupons" title to be visible
  await expect(page.locator('css=.active > .titleSection > h2')).toHaveText('Coupons');

  // Click the "Clear Coupons" link
  await page.locator('xpath=//a[contains(text(),"Clear Coupons")]').click();

  // Wait for the "Offers have been cleared" text to be visible
  await expect(page.locator('css=.navRender')).toHaveText('Offers have been cleared');

  // Click the wrench icon again
  await page.locator('css=.fa-wrench').click();

  // Click the fourth item in the navigation again
  await page.locator('css=.active > .items > .item:nth-child(4)').click();

  // Click the "Sync Coupons" link
  await page.locator('xpath=//a[contains(text(),"Sync Coupons")]').click();

  // Wait for the sync output element to be present
  await page.waitForSelector('css=pre');

  // Click the sixth item in the navigation
  await page.locator('css=.item:nth-child(6) > .primaryLabel').click();
  await page.locator('css=.active > .items > .item:nth-child(6)').click();

  // Wait for the "DTN" title to be visible
  await expect(page.locator('css=.active > .titleSection > h2')).toHaveText('DTN');

  // Click the "Sync Ads" link
  await page.locator('xpath=//a[contains(text(),"Sync Ads")]').click();

  // Wait for the sync output element to be present
  await page.waitForSelector('css=pre');

  // Click the wrench icon again
  await page.locator('css=.fa-wrench').click();

  // Click the seventh item in the navigation
  await page.locator('css=.active > .items > .item:nth-child(7)').click();

  // Wait for the "Events" title to be visible
  await expect(page.locator('css=.active > .titleSection > h2')).toHaveText('Events');

  // Click the "Clear Events" link
  await page.locator('xpath=//a[contains(text(),"Clear Events")]').click();

//   // Pause for 60 seconds
//   await page.waitForTimeout(60000);

  // Wait for the "Events have been cleared" text to be visible
  await expect(page.locator('css=.navRender')).toHaveText('Events have been cleared');

  // Click the wrench icon again
  await page.locator('css=.fa-wrench').click();

  // Click the seventh item in the navigation again
  await page.locator('css=.active > .items > .item:nth-child(7)').click();

  // Click the "Sync Events" link
  await page.locator('xpath=//a[contains(text(),"Sync Events")]').click();

  // Wait for the sync output element to be present
  await page.waitForSelector('css=pre');

  // Click the wrench icon again
  await page.locator('css=.fa-wrench').click();

  // Click the ninth item in the navigation
  await page.locator('css=.active > .items > .item:nth-child(9)').click();

  // Wait for the "Listings" title to be visible
  await expect(page.locator('css=.active > .titleSection > h2')).toHaveText('Listings');

  // Click the "Clear Listings" link
  await page.locator('xpath=//a[contains(text(),"Clear Listings")]').click();

  // Wait for the "Listings have been cleared" text to be visible
  await expect(page.locator('css=.navRender')).toHaveText('Listings have been cleared');

  // Click the sixth primary navigation item
  await page.locator('css=.primaryNav > .item:nth-child(6)').click();

  // Click the ninth item in the navigation again
  await page.locator('css=.active > .items > .item:nth-child(9)').click();

  // Click the "Sync Listings" link
  await page.locator('xpath=//a[contains(text(),"Sync Listings")]').click();

  // Pause for 60 seconds
  // await page.waitForTimeout(60000);

  // NEED A VERIFICATION STEP HERE
  
  // // Navigate back to the home page using the baseURL
  await page.goto(`${baseURL}`);
});
