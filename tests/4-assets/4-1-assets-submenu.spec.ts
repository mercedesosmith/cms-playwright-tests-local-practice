import { test, expect } from '../../fixtures/custom-test';

test('Verifies Asset submenu components',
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

  // Click the third item in the primary navigation
  await page.getByRole('button', { name: ' assets' }).click();

  // Verify the text "Asset Library" is present in the h2
  await page.getByRole('heading', { name: 'Asset Library' }).waitFor({ state: 'visible' });
  await expect(page.getByRole('heading', { name: 'Asset Library' })).toHaveText('Asset Library');

  // Click the "Documents" link
  await page.locator('xpath=//a[@href="/nav/assets/documents/"]').click();

  // Verify the text "Asset Library: Documents" is present in the h1
  await expect(page.locator('css=h1')).toHaveText('Asset Library: Documents');

  // Verify the bulk action toggle is present
  await expect(page.locator('css=.core_bulk_action_toggle')).toBeVisible();

  // Click the third item in the navigation
  await page.locator('css=.item:nth-child(3) > .primaryLabel').click();

  // Click the "External Links" link
  await page.locator('xpath=//a[@href="/nav/assets/links/"]').click();

  // Verify the text "Asset Library: External Links" is present in the h1
  await expect(page.locator('css=h1')).toHaveText('Asset Library: External Links');

  // Verify the "Create" button is present
  await expect(page.locator('css=.button_core_create')).toBeVisible();

  // Click the third item in the navigation
  await page.locator('css=.item:nth-child(3) > .primaryLabel').click();

  // Click the "Images" link
  await page.locator('//a[@href="/nav/assets/images/"]').click();

  // Verify the text "Asset Library: Images" is present in the h1
  await expect(page.locator('css=h1')).toHaveText('Asset Library: Images');

  // Verify the "Create" button is present
  await expect(page.locator('css=.button_core_create')).toBeVisible();

  // Click the third item in the primary navigation
  await page.locator('css=.primaryNav > .item:nth-child(3)').click();

  // Click the "Videos" link
  await page.locator('xpath=//a[@href="/nav/assets/videos/"]').click();

  // Verify the text "Asset Library: Videos" is present in the h1
  await expect(page.locator('css=h1')).toHaveText('Asset Library: Videos');

  // Verify the "Create" button is present
  await expect(page.locator('css=.button_core_create')).toBeVisible();

  // Verify the bulk action toggle is present
  await expect(page.locator('css=.core_bulk_action_toggle')).toBeVisible();

  // Ensure the first item in the primary navigation is visible and click it twice
  await page.locator('css=.primaryNav > .item:first-of-type').waitFor({ state: 'visible' });
  await page.locator('css=.primaryNav > .item:first-of-type').click();
  await page.locator('css=.primaryNav > .item:first-of-type').click();

  // Wait for the "Tasks" heading to be visible
  await page.waitForSelector('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3', { state: 'visible' });

  // Verify the text "Tasks" is present
  await expect(page.locator('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3')).toHaveText('Tasks');
});

