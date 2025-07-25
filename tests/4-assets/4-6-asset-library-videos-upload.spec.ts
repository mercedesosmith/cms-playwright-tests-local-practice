import { test, expect } from '../../fixtures/custom-test';

// Special logic to skip upload tests with Webkit (Safari) browser because it fails for image and video upload (works for document upload)

test('Uploads video to Asset Library and then deletes it',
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
  
  // Increase timeout to 180 seconds
  test.setTimeout(180000); 

  // Navigate directly to the home page using the baseURL
  await page.goto(baseURL, { waitUntil: 'networkidle' });
  
  // Wait for the "Assets" button to be visible
  await page.getByRole('button', { name: ' assets' }).waitFor({ state: 'visible' });

  // Wait for the "Assets" button to be visible
  await page.getByRole('button', { name: ' assets' }).waitFor({ state: 'visible' });

  // Click the "Assets" button in the navigation
  await page.getByRole('button', { name: ' assets' }).click();

  // Wait for the "Videos" link to be visible
  await page.getByRole('link', { name: 'Videos' }).waitFor({ state: 'visible' });

  // Click the "Videos" link in the assets section
  await page.getByRole('link', { name: 'Videos' }).click();

  // Click the "Create New" link to create a new video asset
  await page.getByRole('link', { name: 'Create New' }).click();

  // Verify the "Create New Asset Library: Video" header is visible
  await expect(page.getByRole('heading', { name: 'Create New Asset Library:' })).toBeVisible

  // Select Default for the Content Owner
  await page.getByRole('combobox').selectOption('default');
  
  // Generate a unique name by appending a readable timestamp
  const timestamp = new Date().toLocaleString('en-US', { hour12: true });
  const uniqueName = `Automation - Asset Library Video - Upload ${timestamp}`;

  // Fill in the title for the new video asset using the unique name
  await page.locator('input[name="title"]').fill(uniqueName);

  // Save the unique name for use in subsequent tests
  console.log(`Created asset with name: ${uniqueName}`);
  
  // Select the file from the local machine using a relative path
  await page.locator('input[type="file"]').setInputFiles('./assets/video-asset.mp4');

  // Check if the "Continue Uploading" button is visible
  if (await page.getByRole('button', { name: 'Continue Uploading' }).isVisible()) {
    // Click the "Continue Uploading" button if it is visible
    await page.getByRole('button', { name: 'Continue Uploading' }).click();
  }

  // Wait for the video to be visible, indicating the file upload was successful
  await page.locator('#imageThumb').waitFor({ state: 'visible' });

  // Verify the video is visible
  await expect(page.locator('#imageThumb')).toBeVisible();

  // Click the "Save Changes" button to save the new video asset
  await page.getByRole('button', { name: 'Save Changes' }).click();

  // Verify the new video has been saved to the asset library
  await expect(page.getByText(uniqueName)).toBeVisible();

  // Click the "Edit" link to edit the asset
  await page.locator('tr:first-child a.fa-pencil').click();

  // Verify the "Update Asset Library: Video" form loads
  await expect(page.getByRole('heading', { name: 'Update Asset Library: Video' })).toBeVisible();
  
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

  // Verify the new video has been saved to the asset library with the updated name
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