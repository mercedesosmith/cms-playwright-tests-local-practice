import { test, expect } from '../../fixtures/custom-test';

test('Runs publish and cron jobs',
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
  await page.locator('css=.primaryNav > .item:nth-child(6)').click();

  // Click the "Nav" link in the left navigation
  await page.locator('css=.items:nth-child(2) > .item:nth-child(10)').click();

  // Verify the "Publish Cron" link is present
  await expect(page.locator('xpath=(//a[contains(text(),"Publish Cron")])[2]')).toHaveText('Publish Cron');

  // Click the "Publish Cron" link
  await page.locator('xpath=(//a[contains(text(),"Publish Cron")])[2]').click();

  // Wait for the element containing preformatted text to be present
  await page.waitForSelector('css=pre', { state: 'visible' });

  // Click the wrench icon
  await page.locator('css=.fa-wrench').click();

  // Click the "Public Relations" link in the left navigation
  await page.locator('css=.items:nth-child(2) > .item:nth-child(12)').click();

  // Verify the "Public Relations" title is present
  await expect(page.locator('css=.active > .titleSection > h2')).toHaveText('Public Relations');

  // Click the "Publish Cron" link again
  await page.getByRole('link', { name: 'Publish Cron' }).click();

  // Wait for the element containing preformatted text to be present again
  await page.waitForSelector('css=pre', { state: 'visible' });

  // Click the home icon
  await page.locator('css=.fa-home').click();

  // Verify the "Tasks" text is present
  await expect(page.locator('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3')).toHaveText('Tasks');
});

