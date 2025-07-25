import { test, expect } from '../../fixtures/custom-test';

test('Imports video from youtube into Asset Library then deletes it',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {
  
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
  
  // Fill in the import URL field with a YouTube video link
  await page.locator('input[name="importurl"]').fill('https://www.youtube.com/watch?v=ogDz0vd0aWU');

  // Click the "Import" button to import the video
  await page.getByRole('button', { name: 'Import' }).click();

  // Verify that the imported video link is visible in the asset library
  await expect(page.getByRole('link', { name: 'https://www.youtube.com/watch' })).toBeVisible();
  
  // Generate a unique name by appending a readable timestamp
  const timestamp = new Date().toLocaleString('en-US', { hour12: true });
  const uniqueName = `Automation - Asset Library Video - Import ${timestamp}`;
  
  // Fill in the title for the new video asset using the unique name
  await page.locator('input[name="title"]').fill(uniqueName);
  
  // Save the unique name for use in subsequent tests
  console.log(`Created asset with name: ${uniqueName}`);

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

  //Navigates to the Image Asset Library and searches for the video thumbnail
  await page.getByRole('button', { name: ' assets' }).click();
  await page.getByRole('link', { name: 'Images' }).click();
  await page.getByRole('heading', { name: 'Asset Library: Images' }).click();
  await page.locator('form').filter({ hasText: 'Keyword Asset Exists? Drag/' }).locator('input[name="keyword"]').click();
  await page.locator('form').filter({ hasText: 'Keyword Asset Exists? Drag/' }).locator('input[name="keyword"]').fill('16 things');
  await page.getByRole('button', { name: 'Filter' }).click();

  //Searches for Images that have "16 Things" in the title
  let items = await page.locator('span.title', { hasText: '16 Things' });
  let itemCount = await items.count();
  console.log(`Number of video image thumbs found: ${itemCount}`);

  //Ends if no image found
  if (itemCount === 0) {
    console.log('No items found. Ending test.');
    await page.getByRole('button', { name: ' home' }).click();
    return;
  }

   //While image exists, archives image
  while (itemCount > 0) {
    await page.locator('.multiple > .fa').first().click();
    await page.getByRole('link', { name: 'Archive' }).click();
    await page.getByRole('button', { name: 'OK' }).click();
    // Wait for the DOM to update (optional, adjust as needed)
    await page.waitForTimeout(1000);
    // Re-query the items and update itemCount
    items = await page.locator('span.title', { hasText: '16 Things' });
    itemCount = await items.count();
    console.log(`Number of video image thumbs found: ${itemCount}`);
   }

  //sets filter for archive
  await page.locator('select[name="deleted"]').selectOption('true');
  await page.getByRole('button', { name: 'Filter' }).click();

  //Counts number of Images titled "16 things"
  let archiveditems = await page.locator('span.title', { hasText: '16 Things' });
  let archivedItemsCount = await archiveditems.count();
  console.log(`Number of archived video thumbs found: ${archivedItemsCount}`);

  //While image exists in archive, delete image
  while (archivedItemsCount > 0) {
    // Delete the first position archived asset
    await page.getByRole('link', { name: '' }).first().click();
    await page.getByRole('link', { name: 'Delete' }).click();
    await page.getByRole('button', { name: 'OK' }).click();
    // Wait for the DOM to update (optional)
    await page.waitForTimeout(2000);
    // Re-query the archived items and update the count
    archiveditems = await page.locator('span.title', { hasText: '16 Things' });
    archivedItemsCount = await archiveditems.count();
    console.log(`Number of items found: ${archivedItemsCount}`);
    }

  //Sets filter back to Archived = No
  await page.locator('select[name="deleted"]').selectOption('false');
  await page.getByRole('button', { name: 'Filter' }).click();

  // Navigate back to home
  await page.getByRole('button', { name: ' home' }).click();
});