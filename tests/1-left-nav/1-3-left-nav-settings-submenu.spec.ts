import { test, expect } from '../../fixtures/custom-test';

test('Verifies left navigation submenu items',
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

  // Click the "Settings" link in the primary navigation
  await page.locator('css=.item:nth-child(6) > .primaryLabel').click();

  // Verify the "Settings" title is present
  await expect(page.locator('css=.active > .titleSection > h2')).toHaveText('Settings');

  // Verify the items in the "Settings" section
  await expect(page.locator('css=.active > .items > .item:nth-child(1)')).toHaveText('Assets');
  await expect(page.locator('css=.active > .items > .item:nth-child(2)')).toHaveText('Backups');
  await expect(page.locator('xpath=//a[contains(text(),"CMS Tags")]')).toHaveText('CMS Tags');
  await expect(page.locator('css=.active > .items > .item:nth-child(4)')).toHaveText('Coupons');
  await expect(page.locator('css=.active > .items > .item:nth-child(5)')).toHaveText('Cron');
  await expect(page.locator('css=.active > .items > .item:nth-child(6)')).toHaveText('DTN');
  await expect(page.locator('css=.active > .items > .item:nth-child(7)')).toHaveText('Events');
  await expect(page.locator('css=.active > .items > .item:nth-child(8)')).toHaveText('Field Builder');
  await expect(page.locator('css=.active > .items > .item:nth-child(9)')).toHaveText('Listings');
  await expect(page.locator('css=.items:nth-child(2) > .item:nth-child(10)')).toHaveText('Nav');
  await expect(page.locator('css=.items:nth-child(2) > .item:nth-child(11)')).toHaveText('New Relic');
  await expect(page.locator('css=.items:nth-child(2) > .item:nth-child(12)')).toHaveText('Public Relations');
  await expect(page.locator('css=.items:nth-child(2) > .item:nth-child(13)')).toHaveText('Reporting');
  await expect(page.locator('css=.items:nth-child(2) > .item:nth-child(14)')).toHaveText('Search');
  await expect(page.locator('css=.items:nth-child(2) > .item:nth-child(15)')).toHaveText('Sites');
  await expect(page.locator('xpath=//a[contains(text(),"Tag Manager")]')).toHaveText('Tag Manager');
  await expect(page.locator('css=.items:nth-child(2) > .item:nth-child(17)')).toHaveText('Tasks');
  await expect(page.locator('css=.items:nth-child(2) > .item:nth-child(18)')).toHaveText('Test');
  await expect(page.locator('css=.items:nth-child(2) > .item:nth-child(19)')).toHaveText('Users');
  await expect(page.locator('css=.items:nth-child(2) > .item:nth-child(20)')).toHaveText('Visitors');

  // Click the wrench icon
  await page.locator('css=.fa-wrench').click();

  // Verify the "Tasks" text is present
  await expect(page.locator('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3')).toHaveText('Tasks');
});

