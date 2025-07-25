import { test, expect } from '../../fixtures/custom-test';

test('Verifies Modules submenu components - part 1',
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

  // Click the fourth item in the primary navigation
  await page.getByRole('button', { name: ' modules' }).click();

  // Verify the text "Modules" is present in the h2
  await expect(page.getByRole('heading', { name: 'Modules' })).toHaveText('Modules');

  // Click the first item in the left navigation flyout
  await page.getByRole('button', { name: 'Asset Request ' }).click();

  // Click the "Items" link
  await page.getByRole('link', { name: 'Items' }).click();

  // Verify the text "Asset Request Items" is present in the h1
  await expect(page.locator('css=h1')).toHaveText('Asset Request Items');

  // Verify the "Create" button is present
  await expect(page.locator('css=.button_core_create')).toBeVisible();

  // Click Modules, the fourth item in the primary navigation
  await page.getByRole('button', { name: ' modules' }).click();

  // Click Asset Request, the first item in the left navigation flyout
  await page.getByRole('button', { name: 'Asset Request ' }).click();

  // Click the "Categories" link
  await page.getByRole('link', { name: 'Categories' }).click();

  // Verify the text "Asset Request Categories" is present in the h1
  await expect(page.locator('css=h1')).toHaveText('Asset Request Categories');

  // Verify the "Create" button is present
  await expect(page.locator('css=.button_core_create')).toBeVisible();

  // Click Modules, the fourth item in the primary navigation
  await page.getByRole('button', { name: ' modules' }).click();

  // Click Asset Request, the first item in the left navigation flyout
  await page.getByRole('button', { name: 'Asset Request ' }).click();

  // Click the "Tags" link under Asset Request
  await page.getByRole('link', { name: 'Tags' }).click();

  // Verify the text "Asset Request Tags" is present in the h1
  await expect(page.locator('css=h1')).toHaveText('Asset Request Tags');

  // Verify the "Create" button is present
  await expect(page.locator('css=.button_core_create')).toBeVisible();

  // Click Modules, the fourth item in the primary navigation
  await page.getByRole('button', { name: ' modules' }).click();

  // Click Asset Request, the first item in the left navigation flyout
  await page.getByRole('button', { name: 'Asset Request ' }).click();

  // Click the "Licenses" link
  await page.getByRole('link', { name: 'Licenses' }).click();

  // Verify the text "Asset Request Licenses" is present in the h1
  await expect(page.locator('css=h1')).toHaveText('Asset Request Licenses');

  // Verify the "Create" button is present
  await expect(page.locator('css=.button_core_create')).toBeVisible();

  // Click Modules, the fourth item in the primary navigation
  await page.getByRole('button', { name: ' modules' }).click();

  // Click Asset Request, the first item in the left navigation flyout
  await page.getByRole('button', { name: 'Asset Request ' }).click();

  // Click the "Requests" link
  await page.getByRole('link', { name: 'Requests' }).click();

  // Verify the text "Asset Requests" is present in the h1
  await expect(page.locator('css=h1')).toHaveText('Asset Requests');

  // Click Modules, the fourth item in the primary navigation
  await page.getByRole('button', { name: ' modules' }).click();

  // Click Auto Responder, the second item in the left navigation flyout
  await page.getByRole('button', { name: 'Auto Responder ' }).click();

  // Verify the text "Auto Responder" is present in the h2
  await expect(page.locator('css=.active > .titleSection > h2')).toHaveText('Auto Responder');

  // Click the "Content" link
  await page.getByRole('link', { name: 'Content' }).click();

  // Verify the text "Auto Responder Content" is present in the h1
  await expect(page.locator('css=h1')).toHaveText('Auto Responder Content');

  // Verify the "Create" button is present
  await expect(page.locator('css=.button_core_create')).toBeVisible();

  // Click Modules, the fourth item in the primary navigation
  await page.getByRole('button', { name: ' modules' }).click();

  // Click Auto Responder, the second item in the left navigation flyout
  await page.getByRole('button', { name: 'Auto Responder ' }).click();

  // Click the "Links" link
  await page.getByRole('link', { name: 'Links' }).click();

  // Verify the text "Auto Responder Links" is present in the h1
  await expect(page.locator('css=h1')).toHaveText('Auto Responder Links');

  // Verify the "Create" button is present
  await expect(page.locator('css=.button_core_create')).toBeVisible();

  // Click the home icon
  await page.getByRole('button', { name: ' home' }).click();

  // Verify the text "Tasks" is present
  await expect(page.locator('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3')).toHaveText('Tasks');
});