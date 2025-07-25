import { test, expect } from '../../fixtures/custom-test';

test('Verifies cross site cloning and components',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {

  // Increase timeout to 180 seconds
  test.setTimeout(180000); 

  // Navigate directly to the home page using the baseURL
  await page.goto(baseURL, { waitUntil: 'networkidle' });

  // Wait for the home page to load and the "Tasks" heading to be visible
  await page.waitForSelector('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3', { state: 'visible' });

  //Navigate to Main Navigation navItems
  await page.getByRole('button', { name: ' sitemap' }).click();
  await page.getByRole('button', { name: 'Primary ' }).click();
  await page.getByRole('link', { name: 'Main Navigation' }).click();

  //Verify location
  await page.getByRole('heading', { name: 'Primary: Main Navigation' }).click();

  //Verify navItem does not already exist
  await expect(page.getByText('Automation-new-nav-item', { exact: true })).not.toBeVisible();


  //Create new nav item 
  await page.getByRole('link', { name: 'Create New' }).click();
  await page.locator('input[name="title"]').fill('Automation-new-nav-item');
  await page.locator('input[name="folder"]').fill('automation-new-nav-item');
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
  await page.getByRole('link', { name: 'automation-new-nav-item' }).click();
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

  //Verify navItem does not exist in Secondary navigation
  await page.getByRole('button', { name: ' sitemap' }).click();
  await page.getByRole('button', { name: 'Primary ' }).click();
  await page.getByRole('link', { name: 'Secondary Navigation' }).click();
  await expect(page.getByText('Automation-new-nav-item', { exact: true })).not.toBeVisible();

  //Edit nav item
  await page.getByRole('button', { name: ' sitemap' }).click();
  await page.getByRole('button', { name: 'Primary ' }).click();
  await page.getByRole('link', { name: 'Main Navigation' }).click();
  //await page.getByText('Automation-new-nav-item', { exact: true }).click();
  await page.getByRole('row', { name: '   Automation-new-nav-item' }).getByRole('link').nth(1).click();
  await page.locator('input[name="title"]').click();
  await page.locator('input[name="title"]').press('End');
  await page.locator('input[name="title"]').fill('Automation-new-nav-item-edit');
  await page.getByRole('button', { name: 'Save Changes' }).click();

  //Verify navItem name change
  await page.getByText('Automation-new-nav-item-edit').click();

  //Move navItem to Secondary navigation
  await page.getByRole('row', { name: '   Automation-new-nav-item' }).getByRole('link').nth(3).click();
  await page.getByRole('link', { name: 'Reassign Item' }).click();
  await page.getByRole('combobox').selectOption('section_secondary');
  await page.getByRole('button', { name: 'Save Changes' }).click();

  //Verify navItem does not exist in Main navigation
  await expect(page.getByText('Automation-new-nav-item-edit', { exact: true })).not.toBeVisible();
  //await page.getByText('test-cgqa').first().click();

  //Verify navItem exists in Secondary navigation
  await page.getByRole('button', { name: ' sitemap' }).click();
  await page.getByRole('button', { name: 'Primary ' }).click();
  await page.getByRole('link', { name: 'Secondary Navigation' }).click();
  await page.getByText('Automation-new-nav-item-edit').click();
  
  //Move navItem to Mircosites
  await page.getByRole('link', { name: '' }).nth(4).click();
  await page.getByRole('link', { name: 'Reassign Item' }).click();
  await page.getByRole('combobox').selectOption('section_microsites');
  await page.getByRole('button', { name: 'Save Changes' }).click();

  //Verify navItem does not exist in Secondary navigation
  await expect(page.getByText('Automation-new-nav-item-edit', { exact: true })).not.toBeVisible();

  //Verify navItem exists in Microsites  
  await page.getByText('cross site clone').click();
  await page.getByRole('button', { name: ' sitemap' }).click();
  await page.getByRole('button', { name: 'Primary ' }).click();
  await page.getByRole('link', { name: 'Microsites' }).click();
  await page.getByText('Automation-new-nav-item-edit').click();

  //Edit navItem title
  await page.getByRole('link', { name: '' }).nth(3).click();
  await page.locator('input[name="title"]').click();
  //await page.locator('input[name="title"]').press('ArrowRight');
  await page.locator('input[name="title"]').fill('Automation-new-nav-item-edit-edit');
  await page.getByRole('button', { name: 'Save Changes' }).click();

  //Verify navItem title change
  await page.getByText('Automation-new-nav-item-edit-edit').click();

  //Delete navItem
  await page.getByRole('link', { name: '' }).nth(3).click();
  await page.getByRole('textbox').fill('automation-new-nav-item');
  await page.getByRole('button', { name: 'OK' }).click();

  //Verify navItem no longer exists in Microsites
  await expect(page.getByText('Automation-new-nav-item-edit-edit', { exact: true })).not.toBeVisible();

  //Navigates home
  await page.getByRole('button', { name: 'home' }).click();
  await page.getByRole('heading', { name: 'Tasks' }).click();
});