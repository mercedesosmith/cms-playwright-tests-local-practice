import { test, expect } from '../../fixtures/custom-test';
import { navigateToSection } from '../../helpers/navigation-helpers';
import { PAGE_PATHS } from '../../constants/paths';

test('Navigates to secondary navigation and verifies items',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {

  // Use navigation-helpers and paths constants to navigate to SITEMAP > Primary > Secondary Navigation
  await navigateToSection(page, baseURL, PAGE_PATHS.SITEMAP.SITE_PRIMARY.SECTION_SECONDARY);

  // Click the "Create New" link
  await page.getByRole('link', { name: 'Create New' }).click();

  // Verify the "Title Required" label is present
  await expect(page.getByText('Title Required')).toHaveText('Title Required');

  // Click the title input field
  await page.locator('input[name="title"]').click();

  // Generate a unique nav item name
  const timestamp = new Date().toLocaleString('en-US', { hour12: true });
  const navItemName = `Automation - Secondary Nav Item ${timestamp}`;
  await page.locator('input[name="title"]').type(navItemName);

  // Click the content owner dropdown
  await page.locator('select[name="content_owner"]').click();

  // Select "Default" from the content owner dropdown
  await page.locator('select[name="content_owner"]').selectOption({ label: 'Default' });

  // Click the submit button
  await page.getByRole('button', { name: 'Save Changes' }).click();

  // Verify the "Homepage" text is present in the table
  await expect(page.getByText('Homepage')).toHaveText('Homepage');

  // Click the quickview button for the third row
  await page.getByRole('row', { name: 'Select Homepage Yes 03/20/' }).getByRole('button').click();

  // Verify the "Welcome" heading is present in the iframe
  await expect(page.locator('iframe[name="previewFrame"]').contentFrame().getByRole('heading', { name: 'Welcome' })).toHaveText('Welcome');

  // Click the gear icon on the text box widget
  await page.locator('.row > div > div:nth-child(2) > div:nth-child(3) > .columns > .allowContent > .contentArea > .item > .bar > .gearArea').click();

  // Click the Edit button in the menu
  await page.getByRole('link', { name: 'Edit' }).click();

  // Pause for 1 second
  await page.waitForTimeout(1000);

  // Wait for the iframe to be present
  await page.waitForSelector('xpath=//iframe[contains(@class, \'cke_wysiwyg_frame\')]');

// Run a script to set the iframe content
await page.evaluate(() => {
  const iframe = document.getElementsByClassName('cke_wysiwyg_frame')[0] as HTMLIFrameElement;
  if (iframe.contentDocument) {
    iframe.contentDocument.body.innerHTML = 'Secondary Nav Item - Text Box';
  }
});

// Store the iframe content
const iframeContent = await page.evaluate(() => {
  const iframe = document.getElementsByClassName('cke_wysiwyg_frame')[0] as HTMLIFrameElement;
  return iframe.contentDocument ? iframe.contentDocument.body.innerHTML : '';
});

  // Log the iframe content
  console.log(iframeContent);
  
  // Verify the iframe content is set correctly
  expect(iframeContent).toContain('Secondary Nav Item - Text Box'); 

  // Click the save button
  await page.locator('xpath=(//button[@type=\'submit\'])[2]').click();

  // Verify the "Secondary Nav Item - Text Box" text is present in the iframe
  await expect(page.locator('iframe[name="previewFrame"]').contentFrame().getByText('Secondary Nav Item - Text Box')).toBeVisible();

  // Click the Publish button
  await page.getByRole('button', { name: 'Publish' }).click();

  // Verify the nav item is present in the table
  await expect(page.getByText(navItemName)).toBeVisible();

  // Locate the row containing the nav item
  const row = await page.getByRole('row', { name: navItemName });

  // Ensure the row exists before interacting with it
  await expect(row).toBeVisible();

  // Click the first link (the Edit Content button) within the located row
  await row.getByRole('link').first().click();

  // Verify the "Secondary Nav Item - Text Box" text is present in the iframe
  await expect(page.locator('iframe[name="previewFrame"]').contentFrame().getByText('Secondary Nav Item - Text Box')).toBeVisible();

  // Click the Publish button again
  await page.getByRole('button', { name: 'Publish' }).click();

  // Find the row for the nav item
  const navItemRow = page.locator('tr', { hasText: navItemName });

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