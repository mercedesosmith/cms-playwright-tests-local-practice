import { test, expect } from '../../fixtures/custom-test';
import { navigateToSection } from '../../helpers/navigation-helpers';
import { PAGE_PATHS } from '../../constants/test-data';

// Special logic to skip upload tests with Webkit (Safari) browser because it fails for image and video upload (works for document upload)

test('Uploads image to Asset Library and then deletes it',
  {
      tag: '@smoke'
  }, async ({ page, baseURL, browserName }) => {
  const environmentsToSkip = ['qa', 'staging', 'prod'];
  const isWebKit = browserName === 'webkit';
  const currentEnvironment = baseURL.includes('qa') ? 'qa' :
                          baseURL.includes('staging') ? 'staging' :
                          baseURL === 'https://rc.simpleviewcms.com/plugins/cms/login/?redirecturl=%2Fnav%2Fhome%2F' ? 'prod' :
                          'other';
    
//   // Skip the test if the browser is WebKit and the environment is QA, Staging, or Prod
  test.skip(isWebKit && environmentsToSkip.includes(currentEnvironment), 
  `This test is not compatible with WebKit in ${currentEnvironment} environment.`);
  
  // // Navigate directly to the home page using the baseURL
  // await page.goto(baseURL, { waitUntil: 'networkidle' });
  
  // // Wait for the "Assets" button to be visible
  // await page.getByRole('button', { name: ' assets' }).waitFor({ state: 'visible' });

  // // Click the "Assets" button in the navigation
  // await page.getByRole('button', { name: ' assets' }).click();

  // // Wait for the "Images" link to be visible
  // await page.getByRole('link', { name: 'Images' }).waitFor({ state: 'visible' });

  // // Click the "Images" link in the assets section
  // await page.getByRole('link', { name: 'Images' }).click();

  // Use the helper function to navigate to the Documents section of the Asset Library
  await navigateToSection(page, baseURL, PAGE_PATHS.ASSET_LIBRARY.IMAGES);

  // Click the "Create New" link to create a new image asset
  await page.getByRole('link', { name: 'Create New' }).click();

  // Verify the "Create New Asset Library: Image" header is visible
  await expect(page.getByRole('heading', { name: 'Create New Asset Library:' })).toBeVisible

  // Generate a unique name by appending a readable timestamp
  const timestamp = new Date().toLocaleString('en-US', { hour12: true });
  const uniqueName = `Automation - Asset Library Image ${timestamp}`;

  // Fill in the title for the new image asset using the unique name
  await page.locator('input[name="title"]').fill(uniqueName);

  // Save the unique name for use in subsequent tests
  console.log(`Created asset with name: ${uniqueName}`);
  
  // Select the file from the local machine using a relative path
  await page.locator('input[type="file"]').setInputFiles('./assets/image-asset.jpg');

  // Check if the "Continue Uploading" button is visible
  if (await page.getByRole('button', { name: 'Continue Uploading' }).isVisible()) {
    // Click the "Continue Uploading" button if it is visible
    await page.getByRole('button', { name: 'Continue Uploading' }).click();
  }

  // Wait for the image thumbnail to be visible, indicating the file upload was successful
  await page.locator('#imageThumb').waitFor({ state: 'visible' });

  // Verify the thumbnail is visible
  await expect(page.locator('#imageThumb')).toBeVisible();

  // Select the "default" option from the dropdown menu
  await page.getByRole('combobox').selectOption('default');

  // Click the "Save Changes" button to save the new image asset
  await page.getByRole('button', { name: 'Save Changes' }).click();

  // Verify the new image has been saved to the asset library
  await expect(page.getByText(uniqueName)).toBeVisible();

  // Click the green arrow in the asset list for the specific asset we created
  await page.locator(`div:has-text("${uniqueName}") .multiple > .fa`).first().click();

  // Click the "Edit" link to edit the asset
  await page.getByRole('link', { name: 'Edit' }).click();

  // Verify the "Update Asset Library: Image" form loads
  await expect(page.getByRole('heading', { name: 'Update Asset Library: Image' })).toBeVisible();
  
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

  // Verify the new image has been saved to the asset library with the updated name
  await expect(page.getByText(updatedName)).toBeVisible();

  // Click the green arrow in the asset list for the specific asset we created
  await page.locator(`div:has-text("${uniqueName}") .multiple > .fa`).first().click();

  // Click the "Archive" link to archive the asset
  await page.getByRole('link', { name: 'Archive' }).click();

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

  // Click the green arrow in the asset list for the specific asset we created
  await page.locator(`div:has-text("${updatedName}") .multiple > .fa`).first().click();

  // Click the "Delete" link to permanently delete the asset
  await page.getByRole('link', { name: 'Delete' }).click();

  // Confirm the delete action by clicking "OK"
  await page.getByRole('button', { name: 'OK' }).click();

  // Verify that the updated asset is no longer visible
  await expect(page.getByText(updatedName)).toBeHidden();
});