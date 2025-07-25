import { test, expect } from '../../fixtures/custom-test';

test('Verifies Save And New button',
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

  // Verify the home icon is present
  await expect(page.locator('css=.fa-home')).toBeVisible();

  // Navigate to Asset Library: Documents
  await page.locator('css=.primaryNav > .item:nth-child(3)').click();
  await page.locator('xpath=//a[@href="/nav/assets/documents/"]').click();
  await expect(page.locator('css=h1')).toHaveText('Asset Library: Documents');

  // Verify Save and New button
  await page.click('xpath=//div[3]/div/div[3]/div/a');
  await expect(page.locator('xpath=//button[2]/span')).toHaveText('Save and New');

  // Navigate to Asset Library: External Links
  await page.locator('css=.primaryNav > .item:nth-child(3)').click();
  await page.locator('xpath=//a[@href="/nav/assets/links/"]').click();
  await expect(page.locator('css=h1')).toHaveText('Asset Library: External Links');

  // Verify Save and New button
  await page.click('xpath=//div[3]/div/div[3]/div/a');
  await expect(page.locator('xpath=//button[2]/span')).toHaveText('Save and New');

  // Navigate to Asset Library: Images
  await page.locator('css=.primaryNav > .item:nth-child(3)').click();
  await page.locator('//a[@href="/nav/assets/images/"]').click();
  await expect(page.locator('css=h1')).toHaveText('Asset Library: Images');

  // Verify Save and New button
  await page.click('xpath=//div[3]/div/div[3]/div/a');
  await expect(page.locator('xpath=//button[2]/span')).toHaveText('Save and New');

  // Navigate to Asset Library: Videos
  await page.locator('css=.primaryNav > .item:nth-child(3)').click();
  await page.locator('xpath=//a[@href="/nav/assets/videos/"]').click();
  await expect(page.locator('css=h1')).toHaveText('Asset Library: Videos');

  // Verify Save and New button
  await page.click('xpath=//div[3]/div/div[3]/div/a');
  await expect(page.locator('xpath=//button[2]/span')).toHaveText('Save and New');

  // Navigate to Collection Type: Hero Slides
  await page.click('xpath=//div[4]/span');
  await page.click('css=.active > .items > .item:nth-child(3)');
  await page.click('xpath=//a[contains(.,\'Hero Slides\')]');
  await expect(page.locator('xpath=//h1[contains(.,\'Collection Type: Hero Slides\')]')).toHaveText('Collection Type: Hero Slides');

  // Verify Save and New button
  await page.click('xpath=//div[3]/div/div[3]/div/a');
  await expect(page.locator('xpath=//button[2]/span')).toHaveText('Save and New');

  // Navigate to Collection Type: Slides
  await page.click('xpath=//div[2]/div/div/div/button[3]');
  await page.click('css=.fa-puzzle-piece');
  await page.click('css=.active > .items > .item:nth-child(3)');
  await page.click('xpath=(//a[contains(text(),\'Slides\')])[2]');
  await expect(page.locator('xpath=//h1[contains(.,\'Collection Type: Slides\')]')).toHaveText('Collection Type: Slides');

  // Verify Save and New button
  await page.click('xpath=//div[3]/div/div[3]/div/a');
  await expect(page.locator('css=.button_core_submit_and_new')).toHaveText('Save and New');

  // Navigate to Galleries
  await page.click('xpath=//div[2]/div/div[4]');
  await page.click('css=.active > .items > .item:nth-child(6)');
  await page.click('xpath=//a[contains(.,\'Galleries\')]');
  await expect(page.locator('xpath=//h1[contains(.,\'Galleries\')]')).toHaveText('Galleries');

  // Verify Save and New button
  await page.click('xpath=//div[3]/div/div[3]/div/a');
  await expect(page.locator('xpath=//button[2]')).toHaveText('Save and New');

  // Navigate to Albums
  await page.click('xpath=//button[3]');
  await page.click('css=.fa-puzzle-piece');
  await page.click('css=.active > .items > .item:nth-child(6)');
  await page.click('css=.active > .items > .item:nth-child(2)');
  await expect(page.locator('xpath=//h1[contains(.,\'Albums\')]')).toHaveText('Albums');

  // Verify Save and New button
  await page.click('xpath=//div[3]/div/div[3]/div/a');
  await expect(page.locator('xpath=//button[2]')).toHaveText('Save and New');

  // Navigate to Album Items
  await page.click('xpath=//div[2]/div/div[4]');
  await page.click('css=.active > .items > .item:nth-child(6)');
  await page.click('xpath=//a[contains(.,\'Album Items\')]');
  await page.click('xpath=//div[3]/div/div[3]/div/a');
  await expect(page.locator('xpath=//h1[contains(.,\'Create New Album Item\')]')).toHaveText('Create New Album Item');

  // Verify Save and New button
  await expect(page.locator('xpath=//button[2]/span')).toHaveText('Save and New');
  await page.click('xpath=//form/div/div[2]/div/div/div/button[3]');

  // Navigate to Redirects
  await page.click('css=.fa-wrench');
  await page.getByRole('button', { name: 'Sites' }).click();
  await page.getByRole('button', { name: 'Primary' }).click();
  await page.getByRole('link', { name: 'Redirects' }).click();
  await expect(page.getByRole('heading', { name: 'Redirects' })).toHaveText('Redirects');

  // Verify Save and New button
  await page.click('xpath=//div[3]/div/div[3]/div/a');
  await expect(page.locator('xpath=//button[2]')).toHaveText('Save and New');
  await page.click('xpath=//button[3]');
  await page.click('xpath=//body/div/div[2]/div/div/span');
  await expect(page.getByRole('heading', { name: 'Tasks' })).toBeVisible();
});
