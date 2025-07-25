import { test, expect } from '../../fixtures/custom-test';

test('Tests the autosave feature in pageBuilder',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {
  // Set test timeout to 3 minutes
  test.setTimeout(180000);

  // Go to the home page
  await page.goto(baseURL, { waitUntil: 'networkidle' });

  // Wait for the dashboard "Tasks" heading to appear
  await page.waitForSelector('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3', { state: 'visible' });

  // Open the Sitemap
  await page.getByRole('button', { name: ' sitemap' }).click();

  // Expand the "Primary" navigation section
  await page.getByRole('button', { name: 'Primary ' }).waitFor({ state: 'visible' });
  await page.getByRole('button', { name: 'Primary ' }).click();

  // Click "Main Navigation"
  await page.getByRole('link', { name: 'Main Navigation' }).waitFor({ state: 'visible' });
  await page.getByRole('link', { name: 'Main Navigation' }).click();

  // Start creating a new nav item
  await page.getByRole('link', { name: 'Create New' }).click();
  await page.locator('input[name="title"]').click();

  // Generate a unique nav item name
  const timestamp = new Date().toLocaleString('en-US', { hour12: true });
  const navItemName = `Automation - Autosave ${timestamp}`;
  await page.locator('input[name="title"]').type(navItemName);

  // Set content owner and save the new nav item
  await page.locator('select[name="content_owner"]').selectOption('default');
  await page.getByRole('button', { name: 'Save Changes' }).click();

  // Select the "Automation Layout - Do Not Remove" layout for the nav item
  const layoutRow = page.locator('tr', { hasText: 'Automation Layout - Do Not Remove' });
  await layoutRow.getByRole('button').click();

  // Add a text box widget in Page Builder
  await page.locator('.row > div > div:nth-child(2) > div:nth-child(3) > .columns > .allowContent > .addArea > .addButton').click();

  // Click "Add Widget"
  await page.getByRole('link', { name: 'Add Widget' }).click();

  // Select the specific widget row
  await page.locator('xpath=//tr[21]/td/div/span').click();

  // Click the "Add" button for the widget
  await page.locator('xpath=//tr[21]/td/div[2]/table/tbody/tr/td/div/div/div/button').click();

  // Confirm "Widget: Text Box" heading is present
  await expect(page.locator('xpath=//h1[contains(.,\'Widget: Text Box\')]')).toHaveText('Widget: Text Box');

  // Fill the CKEditor iframe with text
  const ckEditor = page.frameLocator('iframe[title^="Rich Text Editor, ckEditor_"]');
  await ckEditor.locator('html').click();
  await ckEditor.locator('body').fill('Autosave Test');
  await page.getByRole('button', { name: 'Save Changes' }).click();

  // Confirm "Draft autosaved" notification
  await expect(page.getByText('Draft autosaved')).toBeVisible();

  // Verify the text box appears in the preview pane
  const previewPane = page.frameLocator('iframe[name="previewFrame"]');
  await previewPane.locator('body').waitFor();
  await expect(previewPane.locator('xpath=//p[contains(.,\'Autosave Test\')]')).toHaveText('Autosave Test');

  // Exit the page and dismiss the unsaved changes dialog
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'Main Navigation' }).click();

  // Build the Main Navigation URL and go there
  const mainNav = `${new URL('/nav/sitemap/site_primary/section_main/', baseURL).toString()}`;
  await page.goto(mainNav, { waitUntil: 'networkidle' });

  // Wait for the Main Navigation section heading
  await page.waitForSelector('xpath=//h1[contains(.,\'Primary: Main Navigation Navigation Section\')]', { state: 'visible' });

  // Find the row for the nav item we just created
  const navItemRow = page.locator('tr', { hasText: navItemName });

  // Click the first link in the row to verify changes are not published
  await navItemRow.getByRole('link').first().click();

  // Confirm we are on the Panel selection page (not Page Builder)
  await expect(page.getByRole('heading', { name: 'Page Panels' })).toBeVisible();

  // Return to the list of nav items
  await page.getByRole('link', { name: 'Main Navigation' }).click();

  // Go to drafts for the nav item and view them
  await navItemRow.getByRole('link').nth(3).click();
  await page.getByRole('link', { name: 'View Drafts' }).click();

  // Confirm an autosave draft exists
  await expect(page.locator('td', { hasText: 'autosave' })).toBeVisible();

  // Open the draft for editing
  await page.getByRole('link', { name: 'Edit Content' }).click();
  await previewPane.locator('body').waitFor();
  await expect(previewPane.locator('xpath=//p[contains(.,\'Autosave Test\')]')).toHaveText('Autosave Test');

  // Exit the draft and return to nav items list
  await expect(page.getByRole('button', { name: 'Exit' })).toBeVisible();
  await page.getByRole('button', { name: 'Exit' }).click();
  await page.getByRole('link', { name: 'Back to Nav Items' }).click();

  // Extract the text from the third cell's div in the nav item's row to get the folder name
  const navItemFolder = await navItemRow.locator('td:nth-child(3) > div').textContent();
  console.log('divText:', navItemFolder);

  // Delete the nav item: click delete, fill dialog with extracted text, and confirm
  await page.getByRole('row', { name: navItemName }).getByRole('link').nth(2).click();
  await page.getByRole('textbox').fill(navItemFolder ?? '');
  await page.getByRole('button', { name: 'OK' }).click();

  // Confirm the nav item is no longer visible
  await expect(page.getByText(navItemName)).toBeHidden();
});
