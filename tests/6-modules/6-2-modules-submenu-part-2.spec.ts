import { test, expect } from '../../fixtures/custom-test';

test('Verifies Modules submenu components part 2',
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

  // Click the puzzle piece icon
  await page.locator('css=.fa-puzzle-piece').click();

  // Click the fifth item in the left navigation flyout
  await page.locator('css=.active > .items > .item:nth-child(5)').click();

  // Verify the text "Map Publisher" is present in the h2
  await expect(page.locator('css=.active > .titleSection > h2')).toHaveText('Map Publisher');

  // Click the "Maps" link
  await page.locator('xpath=//a[contains(text(),"Maps")]').click();

  // Verify the text "Maps" is present in the h1
  await expect(page.locator('css=h1')).toHaveText('Maps');

  // Verify the "Create" button is present
  await expect(page.locator('css=.button_core_create')).toBeVisible();

  // Click the puzzle piece icon
  await page.locator('css=.fa-puzzle-piece').click();

  // Click the sixth item in the left navigation flyout
  await page.locator('css=.active > .items > .item:nth-child(6)').click();

  // Verify the text "Media Gallery" is present in the h2
  await expect(page.locator('css=.active > .titleSection > h2')).toHaveText('Media Gallery');

  // Click the "Galleries" link
  await page.locator('xpath=//a[contains(text(),"Galleries")]').click();

  // Verify the text "Galleries" is present in the h1
  await expect(page.locator('css=h1')).toHaveText('Galleries');

  // Verify the "Create" button is present
  await expect(page.locator('css=.button_core_create')).toBeVisible();

  // Click the fourth item in the primary navigation
  await page.locator('css=.item:nth-child(4) > .primaryLabel').click();

  // Click the sixth item in the left navigation flyout
  await page.locator('css=.active > .items > .item:nth-child(6)').click();

  // Click the "Albums" link
  await page.locator('xpath=//a[contains(text(),"Albums")]').click();

  // Verify the text "Albums" is present in the h1
  await expect(page.locator('css=h1')).toHaveText('Albums');

  // Verify the "Create" button is present
  await expect(page.locator('css=.button_core_create')).toBeVisible();

  // Click the fourth item in the primary navigation
  await page.locator('css=.item:nth-child(4) > .primaryLabel').click();

  // Click the sixth item in the left navigation flyout
  await page.locator('css=.active > .items > .item:nth-child(6)').click();

  // Click the "Album Items" link
  await page.locator('xpath=//a[contains(text(),"Album Items")]').click();

  // Verify the text "Album Items" is present in the h1
  await expect(page.locator('css=h1')).toHaveText('Album Items');

  // Verify the "Create" button is present
  await expect(page.locator('css=.button_core_create')).toBeVisible();

  // Click the home icon
  await page.locator('css=.fa-home').click();

  // Verify the text "Tasks" is present
  await expect(page.locator('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3')).toHaveText('Tasks');
});