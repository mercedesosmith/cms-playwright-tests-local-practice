import { test, expect } from '../../fixtures/custom-test';
import { navigateToSection } from '../../helpers/navigation-helpers';
import { PAGE_PATHS } from '../../constants/paths';

test('Verifies Blog function by creating, updating, and deleting',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }, testInfo) => {

  // Use navigation-helpers and paths constants to navigate to MODULES > Public Relations > Blog > Posts
  await navigateToSection(page, baseURL, PAGE_PATHS.MODULES.PUBLIC_RELATIONS.BLOG.POSTS);

  // // Verify Automation Blog doesn't already exist
  // const linkExists = await page.getByRole('link', { name: 'Automation Blog' }).isVisible().catch(() => false);
  // const textExists = await page.getByText('Automation Blog', { exact: true }).isVisible().catch(() => false);

  // if (linkExists || textExists) {
  //   throw new Error('Automation Blog exists.  Please clear data before running again.');
  // }

  // Create new Blog
  await page.getByRole('link', { name: 'Create New' }).click();
  
  // Generate a unique name by appending a readable timestamp
  const timestamp = new Date().toLocaleString('en-US', { hour12: true });
  const uniqueName = `Automation - Blog ${timestamp}`;
  await page.locator('input[name="title"]').click();
  await page.locator('input[name="title"]').fill(uniqueName);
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
  await page.locator('iframe[name="previewFrame"]').contentFrame().getByRole('heading', { name: uniqueName }).click();
  await page.locator('iframe[name="previewFrame"]').contentFrame().getByText('This is the text box widget').click();

  // Publishes page
  await page.getByRole('button', { name: 'Publish' }).click();

  // Navigates to external page and uses on screen navigation
  const page2Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: uniqueName }).click();
  const page2 = await page2Promise;
  await page2.getByRole('heading', { name: uniqueName }).waitFor({ state: 'visible' });
  await page2.getByRole('heading', { name: uniqueName }).click();
  await page2.getByText('This is the text box widget').click();
  await page2.getByRole('link', { name: 'Modules' }).hover();
  await page2.getByRole('link', { name: 'Blog' }).click();
  await page2.getByRole('link', { name: uniqueName }).waitFor({ state: 'visible' });
  await page2.getByRole('link', { name: uniqueName }).click();
  await page2.getByRole('heading', { name: uniqueName }).waitFor({ state: 'visible' });
  await page2.getByRole('heading', { name: uniqueName }).click();
  await page2.getByRole('link', { name: 'Previous Post' }).click();
  await page2.getByRole('link', { name: 'Next Post' }).click();
  await page2.getByRole('heading', { name: uniqueName }).waitFor({ state: 'visible' });

  // Close Tab
  await page2.close();
  await page.waitForTimeout(2000);

  // Switch back to the original page and perform an edit
  await page.bringToFront();
  await page.locator('xpath=//body/div[1]/div[3]/div/div[4]/div[2]/table/tbody/tr[1]/td[1]/div/div/div[1]/a[2]').click();
  await page.locator('input[name="title"]').click();
  // Append " - Edit" to the unique name
  const updatedName = `${uniqueName} - Edit`;
  await page.locator('input[name="title"]').fill(updatedName);
  await page.getByRole('button', { name: 'Save Changes' }).click();
  await page.locator('xpath=//body/div[1]/div[3]/div/div[4]/div[2]/table/tbody/tr[1]/td[1]/div/div/div[1]/a[1]').click();
  await page.locator('iframe[name="previewFrame"]').contentFrame().getByRole('heading', { name: updatedName }).click();

  // Edit the content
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
  await page.getByRole('link', { name: updatedName }).click();
  const page3 = await page3Promise;
  await page3.getByRole('heading', { name: updatedName }).click();

  // Close the popup tab
  await page3.close();

  // Switch back to the original page and delete Automation Blog
  await page.getByRole('row', { name: updatedName }).getByRole('link').nth(2).click();
  await page.getByRole('button', { name: 'OK' }).click();

  // Confirm the cross site clone is no longer visible
  await expect(page.getByText(updatedName)).toBeHidden();
});
