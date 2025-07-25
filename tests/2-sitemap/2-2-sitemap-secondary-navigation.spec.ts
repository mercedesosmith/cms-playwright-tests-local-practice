import { test, expect } from '../../fixtures/custom-test';

test('Navigates to secondary navigation and verifies items',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {
  
  // Increase timeout to 180 seconds
  test.setTimeout(180000); 

  // Navigate directly to the home page using the baseURL
  await page.goto(baseURL, { waitUntil: 'networkidle' });

  // Wait for the home page to load and the "Tasks" heading to be visible
  await page.getByRole('heading', { name: 'Tasks' }).waitFor({ state: 'visible' });

  // Click the Sitemap button
  await page.getByRole('button', { name: 'sitemap' }).click();

  // Click the Primary button
  await page.getByRole('button', { name: 'Primary' }).click();

  // Click the "Secondary Navigation" link
  await page.getByRole('link', { name: 'Secondary Navigation' }).click();

  // Verify the "Primary: Secondary Navigation Navigation Section" heading is present
  await expect(page.getByRole('heading', { name: 'Primary: Secondary Navigation' })).toHaveText('Primary: Secondary Navigation Navigation Section');

  // Click the "Create New" link
  await page.getByRole('link', { name: 'Create New' }).click();

  // Verify the "Title Required" label is present
  await expect(page.getByText('Title Required')).toHaveText('Title Required');

  // Click the title input field
  await page.locator('input[name="title"]').click();

  // Type "Automation - CGQA - Nav Item" into the title input field
  await page.locator('input[name="title"]').type('Automation - CGQA - Nav Item');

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
    iframe.contentDocument.body.innerHTML = 'CGQA Secondary Nav Item - Text Box';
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
  expect(iframeContent).toContain('CGQA Secondary Nav Item - Text Box'); 

  // Click the save button
  await page.locator('xpath=(//button[@type=\'submit\'])[2]').click();

  // Verify the "CGQA Secondary Nav Item - Text Box" text is present in the iframe
  await expect(page.locator('iframe[name="previewFrame"]').contentFrame().getByText('CGQA Secondary Nav Item -')).toBeVisible();

  // Click the Publish button
  await page.getByRole('button', { name: 'Publish' }).click();

  // Verify the "Automation - CGQA - Nav Item" text is present in the table
  await expect(page.getByText('Automation - CGQA - Nav Item')).toHaveText('Automation - CGQA - Nav Item');

  // Locate the row containing 'Automation - CGQA - Nav Item'
  const row = await page.getByRole('row', { name: /Automation - CGQA - Nav Item/ });

  // Ensure the row exists before interacting with it
  await expect(row).toBeVisible();

  // Click the first link (the Edit Content button) within the located row
  await row.getByRole('link').first().click();

  // Verify the "CGQA Secondary Nav Item - Text Box" text is present in the iframe
  await expect(page.locator('iframe[name="previewFrame"]').contentFrame().getByText('CGQA Secondary Nav Item -')).toBeVisible();

  // Click the Publish button again
  await page.getByRole('button', { name: 'Publish' }).click();

  // Locate the row containing 'Automation - CGQA - Nav Item'
  await page.getByRole('row', { name: /Automation - CGQA - Nav Item/ });

  // Ensure the row exists before interacting with it
  await expect(row).toBeVisible();
  
  // Click the third link (the delete button) within the located row
  await row.getByRole('link').nth(2).click();

  // Click the search input field
  await page.getByRole('textbox').click();

  // Type "automation-cgqa-nav-item" into the search input field
  await page.getByRole('textbox').fill('automation-cgqa-nav-item');

  // Click the "OK" button
  await page.getByRole('button', { name: 'OK' }).click();

  // Click the Home button
  await page.getByRole('button', { name: 'home' }).click();

  // Verify the "Tasks" text is present
  await expect(page.getByRole('heading', { name: 'Tasks' })).toHaveText('Tasks');
});