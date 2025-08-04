import { test, expect } from '../../fixtures/custom-test';
import { navigateToSection } from '../../helpers/navigation-helpers';
import { PAGE_PATHS } from '../../constants/test-data';

test('Uploads document to asset library then deletes it',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {

  // // ------------------------
  // // Navigate directly to the home page using the baseURL
  // await page.goto(baseURL, { waitUntil: 'networkidle' });
  
  // // Wait for the "Assets" button to be visible
  // await page.getByRole('button', { name: ' assets' }).waitFor({ state: 'visible' });

  // // Click the "Assets" button in the navigation
  // await page.getByRole('button', { name: ' assets' }).click();
  
  // // Wait one second
  // await new Promise(resolve => setTimeout(resolve, 1000));

  // // Wait for the "Documents" link to be visible
  // await page.getByRole('link', { name: 'Documents' }).waitFor({ state: 'visible' });

  // // Click the "Documents" link in the assets section
  // await page.getByRole('link', { name: 'Documents' }).click();
  // // ------------------------

  // Use the helper function to navigate to the Documents section of the Asset Library
  await navigateToSection(page, baseURL, PAGE_PATHS.ASSET_LIBRARY.DOCUMENTS);

  // Click the "Create New" link to create a new document asset
  await page.getByRole('link', { name: 'Create New' }).click();

  // Verify the "Create New Asset Library: Document" header is visible
  await expect(page.getByRole('heading', { name: 'Create New Asset Library:' })).toBeVisible();

  // Generate a unique name by appending a readable timestamp
  const timestamp = new Date().toLocaleString('en-US', { hour12: true });
  const uniqueName = `Automation - Asset Library Document ${timestamp}`;

  // Fill in the title for the new document asset using the unique name
  await page.locator('input[name="title"]').fill(uniqueName);

  // Save the unique name for use in subsequent tests
  console.log(`Created asset with name: ${uniqueName}`);

  // Select the file from the local machine using a relative path
  await page.locator('input[type="file"]').setInputFiles('./assets/document-asset.pdf');

  // Check if the "Continue Uploading" button is visible
  if (await page.getByRole('button', { name: 'Continue Uploading' }).isVisible()) {
    // Click the "Continue Uploading" button if it is visible
    await page.getByRole('button', { name: 'Continue Uploading' }).click();
  }

  // Wait for the document to be visible, indicating the file upload was successful
  await page.locator('#imageThumb').waitFor({ state: 'visible' });

  // Verify the document is visible
  await expect(page.locator('#imageThumb')).toBeVisible();

  // Select Default for the Content Owner
  await page.getByRole('combobox').selectOption('default');
  
  // Click the "Save Changes" button to save the new document asset
  await page.getByRole('button', { name: 'Save Changes' }).click();

  // Verify the new document has been saved to the asset library
  await expect(page.getByText(uniqueName)).toBeVisible();

  // Click the "Edit" link to edit the asset
  await page.locator('tr:first-child a.fa-pencil').click();

  // Verify the "Update Asset Library: Document" form loads
  await expect(page.getByRole('heading', { name: 'Update Asset Library: Document' })).toBeVisible();
  
  // Click the title input field to edit the asset title
  await page.locator('input[name="title"]').click();

  // Append " - Edit" to the unique name
  const updatedName = `${uniqueName} - Edit`;

  // Update the title of the asset
  await page.locator('input[name="title"]').fill(updatedName);

  // Save the updated name for use in subsequent tests
  console.log(`Updated asset name: ${updatedName}`);

  // Click the "Save Changes" button to save the updated asset
  await page.getByRole('button', { name: 'Save Changes' }).click();

  // Verify the new document has been saved to the asset library with the updated name
  await expect(page.getByText(updatedName)).toBeVisible();

  // Click the "Archive" link to archive the asset
  await page.locator('body > div.cmsHome > div.navRender > div > div.row.results > div.listContainer > table > tbody > tr:nth-child(1) > td.actions > div > div > div.singles > a.fa.fa-trash-o.squareButton.action.action_core_delete.defaultHandler').click();

  // Confirm the archive action by clicking "OK"
  await page.getByRole('button', { name: 'OK' }).click();

  // Verify that the updated asset is no longer visible
  await expect(page.getByText(updatedName)).toBeHidden();

  // Select the "deleted" option from the dropdown menu to filter archived assets
  await page.locator('select[name="deleted"]').selectOption('true');

  // Click the "Filter" button to apply the filter
  await page.getByRole('button', { name: 'Filter' }).click();

  // Verify the newly archived asset appears in the list
  await expect(page.getByText(updatedName)).toBeVisible();

  // Click the first green arrow in the asset list
  await page.locator('.multiple > .fa').first().click();

  // Click the "Delete" link to permanently delete the asset
  await page.locator('body > div.cmsHome > div.navRender > div > div.row.results > div.listContainer > table > tbody > tr:nth-child(1) > td.actions > div > div > div.singles > a.fa.fa-trash-o.squareButton.action.action_core_delete.defaultHandler').click();

  // Confirm the delete action by clicking "OK"
  await page.getByRole('button', { name: 'OK' }).click();

  // Verify that the updated asset is no longer visible
  await expect(page.getByText(updatedName)).toBeHidden();
});