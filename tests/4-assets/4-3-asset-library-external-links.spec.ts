import { test, expect } from '../../fixtures/custom-test';

test('Creates external link in Asset Library then deletes it',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {
  
  // Increase timeout to 180 seconds
  test.setTimeout(180000); 

  // Navigate directly to the home page using the baseURL
  await page.goto(baseURL, { waitUntil: 'networkidle' });

  // Wait for the "Assets" button to be visible
  await page.getByRole('button', { name: ' assets' }).waitFor({ state: 'visible' });

  // Click the "Assets" button in the navigation
  await page.getByRole('button', { name: ' assets' }).click();

  // Wait for the "External Links" link to be visible
  await page.getByRole('link', { name: 'External Links' }).waitFor({ state: 'visible' });

  // Click the "External Links" link in the assets section
  await page.getByRole('link', { name: 'External Links' }).click();

  // Click the "Create New" link to create a new external link asset
  await page.getByRole('link', { name: 'Create New' }).click();

  // Verify the "Create New Asset Library: External Links" header is visible
  await expect(page.getByRole('heading', { name: 'Create New Asset Library:' })).toBeVisible

  // Generate a unique name by appending a readable timestamp
  const timestamp = new Date().toLocaleString('en-US', { hour12: true });
  const uniqueName = `Automation - Asset Library External Link ${timestamp}`;

  // Fill in the title for the new video asset using the unique name
  await page.locator('input[name="title"]').fill(uniqueName);

  // Save the unique name for use in subsequent tests
  console.log(`Created asset with name: ${uniqueName}`);

  // Enter the URL for the external link
  await page.locator('input[name="url"]').click();
  await page.locator('input[name="url"]').fill('https://www.simpleviewinc.com');

  // Select Default for the Content Owner
  await page.getByRole('combobox').selectOption('default');

  // Click the "Save Changes" button to save the new external link asset
  await page.getByRole('button', { name: 'Save Changes' }).click();

  // Verify the new external link has been saved to the asset library
  await expect(page.getByText(uniqueName)).toBeVisible();

  // Click the "Edit" link to edit the asset only if the row contains the uniqueName
  const editRow = page.locator('tr', { hasText: uniqueName });
  await editRow.locator('a.fa-pencil').click();

  // Verify the "Update Asset Library: External Link" form loads
  await expect(page.getByRole('heading', { name: 'Update Asset Library:' })).toBeVisible();
  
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

  // Verify the new external link has been saved to the asset library with the updated name
  await expect(page.getByText(updatedName)).toBeVisible();

  // Click the "Delete" link to delete the asset only if the row contains the updatedName
  const deleteRow = page.locator('tr', { hasText: updatedName });
  await deleteRow.locator('a.fa.fa-trash-o.squareButton.action.action_core_delete.defaultHandler').click();

  // Confirm the delete action by clicking "OK"
  await page.getByRole('button', { name: 'OK' }).click();

  // Verify that the updated asset is no longer visible
  await expect(page.getByText(updatedName)).toBeHidden();
});