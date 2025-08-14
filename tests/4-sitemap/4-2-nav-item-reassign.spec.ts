import { test, expect } from '../../fixtures/custom-test';
import { navigateToSection } from '../../helpers/navigation-helpers';
import { PAGE_PATHS } from '../../constants/paths';

test('Verifies nav item can be cloned, edited, and reassigned to another section',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {

  //Use navigation-helpers and paths constants to navigate to SITEMAP > Primary > Main Navigation
  await navigateToSection(page, baseURL, PAGE_PATHS.SITEMAP.SITE_PRIMARY.SECTION_MAIN);

  // //Verify navItem does not already exist
  // await expect(page.getByText('Automation-new-nav-item', { exact: true })).not.toBeVisible();

  //Create new nav item 
  await page.getByRole('link', { name: 'Create New' }).click();
  // Generate a unique nav item name
  const timestamp = new Date().toLocaleString('en-US', { hour12: true });
  const uniqueName = `Automation - Reassign Nav Item ${timestamp}`;
  await page.locator('input[name="title"]').type(uniqueName);
  await page.locator('select[name="content_owner"]').selectOption('default');
  await page.getByRole('button', { name: 'Save Changes' }).click();

  //Select an existing navItem for clone
  await page.getByText('Existing Nav Item').click();
  await page.getByRole('row', { name: 'Select About Simpleview /' }).getByRole('button').click();

  //Verify preview displays text from existing page
  await page.locator('iframe[name="previewFrame"]').contentFrame().getByRole('heading', { name: 'About Simpleview' }).click();

  //Add additional elements prior to publishing
    // Add slides
    await page.locator('.row > div > div:nth-child(2) > div:nth-child(3) > div > div > div:nth-child(3) > .addButton').click();
    await page.getByRole('link', { name: 'Add Widget' }).click();
    await page.getByText('Collections', { exact: true }).click();
    await page.getByRole('row', { name: 'Select Slides Partial AMP Compliance', exact: true }).getByRole('button').click();
    await page.locator('select[name="template"]').selectOption('custom_core_callout_tiles_3_across_fullwidth');
    await page.locator('input[name="templateData_title"]').fill('Automation-slides');
    await page.getByRole('radio', { name: 'Slides' }).check();
    await page.getByRole('button', { name: 'Browse' }).nth(1).click();
    await page.getByRole('button', { name: 'Filter' }).click();
    await page.getByRole('row', { name: 'Select    Adopt a Dog Here' }).getByRole('button').click();
    await page.getByRole('button', { name: 'Browse' }).nth(1).click();
    await page.locator('form').filter({ hasText: 'Keyword Is DTN Ad? All No Yes' }).locator('input[name="keyword"]').click();
    await page.locator('form').filter({ hasText: 'Keyword Is DTN Ad? All No Yes' }).locator('input[name="keyword"]').fill('dog');
    await page.getByRole('button', { name: 'Filter' }).click();
    await page.getByRole('row', { name: 'Select    Dog-Friendly' }).getByRole('button').click();
    await page.getByRole('button', { name: 'Browse' }).nth(1).click();
    await page.locator('form').filter({ hasText: 'Keyword Is DTN Ad? All No Yes' }).locator('input[name="keyword"]').click();
    await page.locator('form').filter({ hasText: 'Keyword Is DTN Ad? All No Yes' }).locator('input[name="keyword"]').fill('dog');
    await page.getByRole('button', { name: 'Filter' }).click();
    await page.getByRole('row', { name: 'Select    Orlando Dogs' }).getByRole('button').click();
    await page.getByRole('button', { name: 'Save Changes' }).click();
  
    //Add Listings
     await page.locator('.row > div > div:nth-child(2) > div:nth-child(3) > div > div > div:nth-child(3) > .addButton').click();
     await page.getByRole('link', { name: 'Add Widget' }).click();
     await page.getByRole('cell', { name: ' Listings' }).locator('span').click();
     await page.getByRole('row', { name: 'Select Layout - List View Add a list of listings', exact: true }).getByRole('button').click();
     await page.locator('select[name="listingcats"]').selectOption('1820');
     await page.getByRole('button', { name: 'Save Changes' }).click();

  //Publish
  await page.getByRole('button', { name: 'Publish' }).click();

  //Nav to external preview and verify page was created
  const page3Promise = page.waitForEvent('popup');
  
  // Find the row for the nav item
  const navItemRow1 = page.locator('tr', { hasText: uniqueName });

  // Extract the text from the third cell's div in the nav item's row to get the folder name
  const navItemFolder1 = await navItemRow1.locator('td:nth-child(3) > div').textContent();
  console.log('divText:', navItemFolder1);
  // Click the folder to go to the front end preview
  await page.getByRole('link', { name: navItemFolder1 }).click();
  const page3 = await page3Promise;
  await page3.getByRole('heading', { name: 'About Simpleview' }).click();
  await page3.getByRole('heading', { name: 'Automation-slides' }).click();
  await page3.getByText('Keyword').click();
  await page3.getByRole('textbox', { name: 'Search' }).click();
  await page3.getByRole('textbox', { name: 'Search' }).fill('simple');
  await page3.getByRole('button', { name: 'filter on keyword' }).click();
  await page3.getByRole('link', { name: 'The Simple Island', exact: true }).click();

  // Close Tab
  await page3.close();
  await page.waitForTimeout(2000);
    
  // Switch back to the original page and perform an edit
  await page.bringToFront();

  //Use navigation-helpers and paths constants to navigate to SITEMAP > Primary > Secondary Navigation
  await navigateToSection(page, baseURL, PAGE_PATHS.SITEMAP.SITE_PRIMARY.SECTION_SECONDARY);
  //Verify navItem does not exist in Secondary navigation
  await expect(page.getByText(uniqueName, { exact: true })).not.toBeVisible();

  //Use navigation-helpers and paths constants to navigate to SITEMAP > Primary > Main Navigation
  await navigateToSection(page, baseURL, PAGE_PATHS.SITEMAP.SITE_PRIMARY.SECTION_MAIN);
  
  //Edit nav item
  await page.getByText(uniqueName, { exact: true }).click();
  await page.getByRole('row', { name: uniqueName }).getByRole('link').nth(1).click();
  await page.locator('input[name="title"]').click();
  await page.locator('input[name="title"]').press('End');
  // Append " - Edit" to uniqueName
  const updatedName = `${uniqueName} - Edit`;
  await page.locator('input[name="title"]').fill(updatedName);
  await page.getByRole('button', { name: 'Save Changes' }).click();

  //Verify nav Item name change
  await page.getByText(updatedName).click();

  //Move navItem to Secondary navigation
  await page.getByRole('row', { name: updatedName }).getByRole('link').nth(3).click();
  await page.getByRole('link', { name: 'Reassign Item' }).click();
  await page.getByRole('combobox').selectOption('section_secondary');
  await page.getByRole('button', { name: 'Save Changes' }).click();

  //Verify navItem does not exist in Main navigation
  await expect(page.getByText(updatedName, { exact: true })).not.toBeVisible();
  
  //Use navigation-helpers and paths constants to navigate to SITEMAP > Primary > Secondary Navigation
  await navigateToSection(page, baseURL, PAGE_PATHS.SITEMAP.SITE_PRIMARY.SECTION_SECONDARY);
  //Verify navItem exists in Secondary navigation
  await page.getByText(updatedName).click();
  
  //Move navItem to Mircosites
  await page.getByRole('link', { name: '' }).nth(4).click();
  await page.getByRole('link', { name: 'Reassign Item' }).click();
  await page.getByRole('combobox').selectOption('section_microsites');
  await page.getByRole('button', { name: 'Save Changes' }).click();

  //Verify navItem does not exist in Secondary navigation
  await expect(page.getByText(updatedName, { exact: true })).not.toBeVisible();

  //Use navigation-helpers and paths constants to navigate to SITEMAP > Primary > Microsites
  await navigateToSection(page, baseURL, PAGE_PATHS.SITEMAP.SITE_PRIMARY.SECTION_MICROSITES);
   //Verify navItem exists in Microsites 
   await page.getByText(updatedName).click();

  //Edit navItem title
  await page.getByRole('link', { name: '' }).nth(3).click();
  await page.locator('input[name="title"]').click();
  //await page.locator('input[name="title"]').press('ArrowRight');
  // Update the updated name
   const updatedUpdatedName = `${updatedName} - Edit`;
  await page.locator('input[name="title"]').fill(updatedUpdatedName);
  await page.getByRole('button', { name: 'Save Changes' }).click();

  //Verify navItem title change
  await page.getByText(updatedUpdatedName).click();

  // Find the row for the nav item with the name updated (twice) name
  const navItemRow2 = page.locator('tr', { hasText: updatedUpdatedName });

  // Extract the text from the third cell's div in the nav item's row to get the folder name
  const navItemFolder2 = await navItemRow2.locator('td:nth-child(3) > div').textContent();
  console.log('divText:', navItemFolder2);

  // Delete the nav item: click delete, fill dialog with extracted text, and confirm
  await page.getByRole('row', { name: updatedUpdatedName }).getByRole('link').nth(2).click();
  await page.getByRole('textbox').fill(navItemFolder2 ?? '');
  await page.getByRole('button', { name: 'OK' }).click();

  // Confirm the nav item is no longer visible
  await expect(page.getByText(updatedUpdatedName)).toBeHidden();
});