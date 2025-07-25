import { test, expect } from '../../fixtures/custom-test';

test('Adds listings list view widget to pageBuilder',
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

  // Click the Sitemap icon
  await page.getByRole('button', { name: ' sitemap' }).click();

  // Wait for the "Primary" button to be visible before clicking it
  await page.getByRole('button', { name: 'Primary ' }).waitFor({ state: 'visible' });
  await page.getByRole('button', { name: 'Primary ' }).click();

  // Wait for the "Main Navigation" link to be visible before clicking it
  await page.getByRole('link', { name: 'Main Navigation' }).waitFor({ state: 'visible'});
  await page.getByRole('link', { name: 'Main Navigation' }).click();

  // Verify h1 text
  await expect(page.locator('xpath=//h1[contains(.,\'Primary: Main Navigation Navigation Section\')]')).toHaveText('Primary: Main Navigation Navigation Section');

  // Verify the nav item titled with text "QA Automation Test - Do not move" is present
  await expect(page.locator('xpath=//tr[13]/td[2]/div')).toHaveText('QA Automation Test - Do not move');

  // Click the edit link for the row to go to Page Builder
  await page.getByRole('row', { name: 'QA Automation Test - Do' }).getByRole('link').first().click();

  // Click the "Add" button to open the widget selection menu
  await page.getByText('Add', { exact: true }).nth(2).click();

  // Click the "Add Widget" link to start adding a new widget
  await page.getByRole('link', { name: 'Add Widget' }).click();

  // Select the "Listings" widget from the list
  await page.locator('div').filter({ hasText: /^Listings$/ }).click();

  // Click the button to select the "List View" layout for the Listings widget
  await page.getByRole('row', { name: 'Select Layout - List View Add a list of listings', exact: true }).getByRole('button').click();

  // Select the "Restaurant Week $" category from the dropdown
  await page.locator('select[name="listingcats"]').selectOption('1820');

  // Save the changes made to the widget
  await page.getByRole('button', { name: 'Save Changes' }).click();

  // Switch to the iframe and verify the "Keyword" text is visible
  await page.locator('iframe[name="previewFrame"]').contentFrame().getByText('Keyword').waitFor({ state: 'visible' });

  // Click the "List" link
  await page.locator('iframe[name="previewFrame"]').contentFrame().getByText('List').click();

  // Click to remove the widget
  await page.locator('.contentArea > .item > .bar > .gearArea > .fa').first().click();
  await page.getByRole('link', { name: ' Remove' }).click();
  await page.getByRole('button', { name: 'Yes, I want to remove' }).click();

  // Switch to the iframe and verify the "Keyword" text is no longer visible
  await page.locator('iframe[name="previewFrame"]').contentFrame().getByText('Keyword').waitFor({ state: 'detached' });

  // Click the Exit button to close Page Builder
  await page.getByRole('button', { name: 'Exit' }).click();

  // Listen for the browser dialog event and confirm exit without saving
  page.on('dialog', async (dialog) => {
    console.log(`Dialog message: ${dialog.message()}`); // Log the dialog message
    await dialog.accept(); // Click "OK" to accept the dialog
  });

  // Navigate back to the Home page
  await page.getByRole('button', { name: 'home' }).click();
  await expect(page.locator('xpath=//div[@id=\'sv-cms-dashboard\']/div/div/div/div/div/h3')).toHaveText('Tasks');
});
