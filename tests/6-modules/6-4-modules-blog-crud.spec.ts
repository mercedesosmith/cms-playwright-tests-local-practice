import { test, expect } from '../../fixtures/custom-test';

test('Verifies Blog function by creating, updating, and deleting',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {
  // Increase timeout to 180 seconds
  test.setTimeout(180000);

  // Navigate directly to the home page using the baseURL
  await page.goto(baseURL, { waitUntil: 'networkidle' });

  // Wait for the home page to load and the "Tasks" heading to be visible
  await page.waitForSelector('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3', { state: 'visible' });

  // Navigate to Blog
  await page.getByRole('button', { name: 'modules' }).click();
  await page.getByRole('button', { name: 'Public Relations' }).click();
  await page.getByRole('button', { name: 'Blog ', exact: true }).click();
  await page.getByRole('link', { name: 'Posts' }).click();

  // Verify Location
  await page.getByRole('heading', { name: 'Blog Posts' }).click();

  // Verify Automation Blog doesn't already exist
  const linkExists = await page.getByRole('link', { name: 'Automation Blog' }).isVisible().catch(() => false);
  const textExists = await page.getByText('Automation Blog', { exact: true }).isVisible().catch(() => false);

  if (linkExists || textExists) {
    throw new Error('Automation Blog exists.  Please clear data before running again.');
  }

  // Create new Blog
  await page.getByRole('link', { name: 'Create New' }).click();
  await page.getByText('Title Required').click();
  await page.locator('input[name="title"]').click();
  await page.locator('input[name="title"]').fill('Automation Blog');
  await page.getByRole('button', { name: 'Save Changes' }).click();

  // Add Blog text
  await page.getByText('Add', { exact: true }).click();
  await page.getByRole('link', { name: 'Add Widget' }).click();
  await page.getByText('Text', { exact: true }).click();
  await page.getByRole('button', { name: 'Select' }).click();

  // Switch to the second iframe to edit the text box content
  const frame2 = page.frameLocator('#cke_1_contents > iframe');
  await frame2.locator('body').waitFor();

  // Click inside the HTML body
  await frame2.locator('xpath=//html').click();

  // Edit the content of the text box
  await frame2.locator('xpath=//body').fill('This is the text box widget contained in the blog post.  Carry On.');

  // Click the save button
  await page.locator('button:has-text("Save Changes"):visible').click();

  // Verify the text "Automation Blog" is present with content in pageBuilder
  await page.locator('iframe[name="previewFrame"]').contentFrame().getByRole('heading', { name: 'Automation Blog' }).click();
  await page.locator('iframe[name="previewFrame"]').contentFrame().getByText('This is the text box widget').click();

  // Publishes page
  await page.getByRole('button', { name: 'Publish' }).click();

  // Navigates to external page and uses on screen navigation
  const page2Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Automation Blog' }).click();
  const page2 = await page2Promise;
  await page2.getByRole('heading', { name: 'Automation Blog' }).click();
  await page2.getByText('This is the text box widget').click();
  await page2.getByRole('link', { name: 'Modules' }).hover();
  await page2.getByRole('link', { name: 'Blog' }).click();
  await page2.getByRole('link', { name: 'Automation Blog' }).click();
  await page2.getByRole('heading', { name: 'Automation Blog' }).click();
  await page2.getByRole('link', { name: 'Previous Post' }).click();
  await page2.getByRole('link', { name: 'Next Post' }).click();
  await page2.getByRole('heading', { name: 'Automation Blog' }).click();

  // Close Tab
  await page2.close();
  await page.waitForTimeout(2000);

  // Switch back to the original page and perform an edit
  await page.bringToFront();
  await page.locator('xpath=//body/div[1]/div[3]/div/div[4]/div[2]/table/tbody/tr[1]/td[1]/div/div/div[1]/a[2]').click();
  await page.locator('input[name="title"]').click();
  await page.locator('input[name="title"]').fill('Automation Blog Edit');
  await page.getByRole('button', { name: 'Save Changes' }).click();
  await page.locator('xpath=//body/div[1]/div[3]/div/div[4]/div[2]/table/tbody/tr[1]/td[1]/div/div/div[1]/a[1]').click();
  await page.locator('iframe[name="previewFrame"]').contentFrame().getByRole('heading', { name: 'Automation Blog Edit' }).click();

  // Attempted to do an edit of the text in text editor but am unable.
  await page.getByTitle('Content Menu').nth(1).click();
  await page.getByRole('link', { name: ' Edit' }).click();

  // Locate and edit the content of the CKEditor iframe
  const frame3 = page.frameLocator('iframe[title^="Rich Text Editor, ckEditor_"]');
  await frame3.locator('html').click();
  await frame3.locator('body').fill('This is the text box widget contained in the blog post.  Carry On. - Edit');
  await page.getByRole('button', { name: 'Save Changes' }).click();

  // Publish page
  await page.getByRole('button', { name: 'Publish' }).click();

  // Verify changes on external page
  const page3Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Automation Blog Edit' }).click();
  const page3 = await page3Promise;
  await page3.getByRole('heading', { name: 'Automation Blog Edit' }).click();

  // Close the popup tab
  await page3.close();

  // Switch back to the original page and delete Automation Blog
  await page.bringToFront();
  await page.locator('xpath=//body/div[1]/div[3]/div/div[4]/div[2]/table/tbody/tr[1]/td[1]/div/div/div[1]/a[3]').click();
  await page.getByRole('button', { name: 'OK' }).click();

  // Navigate back to home
  await page.getByRole('button', { name: ' home' }).click();
});
