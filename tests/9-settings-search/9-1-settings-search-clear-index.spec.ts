import { test, expect } from '../../fixtures/custom-test';

test('Clears and indexes search',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {
  
  // Increase timeout to 180 seconds
  test.setTimeout(180000); 

  // Navigate directly to the home page using the baseURL
  await page.goto(baseURL, { waitUntil: 'networkidle' });

  // Wait for the home page to load and the "Tasks" heading to be visible
  await page.waitForSelector('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3', { state: 'visible' });

  // Verify the "Tasks" text is present
  await expect(page.locator('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3')).toHaveText('Tasks');

  // Click the wrench icon
  await page.locator('css=.fa-wrench').click();

  // Click the "Search" link in the left navigation
  await page.locator('css=.items:nth-child(2) > .item:nth-child(14)').click();

  // Verify the "Search" title is present
  await expect(page.locator('css=.active > .titleSection > h2')).toHaveText('Search');

  // Click the "Clear Index" link
  await page.locator('xpath=//a[contains(text(),"Clear Index")]').click();
  await page.waitForTimeout(30000);

  // Wait for the element containing preformatted text to be present
  await page.waitForSelector('css=pre', { state: 'visible' });

  // Click the "Settings" link in the primary navigation
  await page.locator('css=.primaryNav > .item:nth-child(6)').click();

  // Click the "Search" link in the left navigation again
  await page.locator('css=.items:nth-child(2) > .item:nth-child(14)').click();

  // Click the "Index" link
  await page.locator('xpath=(//a[contains(text(),"Index")])[4]').click();
  await page.waitForTimeout(30000);

  // Wait for the element containing preformatted text to be present again
  await page.waitForSelector('css=pre', { state: 'visible' });

  // Click the "Settings" link in the primary navigation
  await page.locator('css=.item:nth-child(6) > .primaryLabel').click();

  // Click the "Search" link in the left navigation again
  await page.locator('css=.items:nth-child(2) > .item:nth-child(14)').click();

  // Click the "Index" link again
  await page.locator('xpath=(//a[contains(text(),"Index")])[4]').click();
  await page.waitForTimeout(30000);

  // Wait for the element containing preformatted text to be present again
  await page.waitForSelector('css=pre', { state: 'visible' });

  // Click the first item with a handler
  await page.locator('css=.hasHandler:nth-child(1)').click();

  // Verify the "Tasks" text is present
  await expect(page.locator('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3')).toHaveText('Tasks');
});

