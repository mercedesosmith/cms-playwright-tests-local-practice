import { test, expect } from '../../fixtures/custom-test';
import { navigateToSection } from '../../helpers/navigation-helpers';
import { PAGE_PATHS } from '../../constants/paths';

test('Verifies cross site clone can be created from Multi site into Primary site',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {

  // Use navigation-helpers and paths constants to navigate to SITEMAP > Primary > Main Navigation
  await navigateToSection(page, baseURL, PAGE_PATHS.SITEMAP.SITE_PRIMARY.SECTION_MAIN);

  // Start creating a new nav item
  await page.getByRole('link', { name: 'Create New' }).click();
  await page.locator('input[name="title"]').click();

  // Generate a unique nav item name
  const timestamp = new Date().toLocaleString('en-US', { hour12: true });
  const navItemName = `Automation - Clone from Multi Site ${timestamp}`;
  await page.locator('input[name="title"]').type(navItemName);

  // Set content owner and save the new nav item
  await page.locator('select[name="content_owner"]').selectOption('default');
  await page.getByRole('button', { name: 'Save Changes' }).click();

  // Search and select nav item existing on Multi site (cross-site) to clone to Primary site
  await page.getByText('Existing Nav Item').click();
  // await page.locator('form').filter({ hasText: 'Keyword Site primary multi' }).locator('input[name="keyword"]').click();
  await page.locator('form').filter({ hasText: 'Keyword Site primary multi' }).locator('input[name="keyword"]').fill('home');
  await page.locator('form').filter({ hasText: 'Keyword Site primary multi' }).locator('select[name="site_name"]').selectOption('multi');
  await page.getByRole('button', { name: 'Filter' }).click();
  await page.getByRole('button', { name: 'Select' }).click();
  
  // Confirm incompatible panel is handled/displayed properly
  await expect(page.locator('iframe[name="previewFrame"]').contentFrame().getByText('Saved \'Main Multi\' panel plugins_common_header_multi removed')).toBeVisible();
  
  // Confirm compatible widget is handled/displayed properly
  await expect(page.locator('iframe[name="previewFrame"]').contentFrame().getByRole('heading', { name: 'Events' })).toBeVisible();

  // Publish the page
  await expect(page.getByRole('button', { name: 'Publish' })).toBeVisible();
  await page.getByRole('button', { name: 'Publish' }).click();
    
  // Wait for the Main Navigation section heading and confirm cross site clone is present
  await page.waitForSelector('xpath=//h1[contains(.,\'Primary: Main Navigation Navigation Section\')]', { state: 'visible' });
  await expect(page.getByText(navItemName)).toBeVisible();

  // Find the row for the nav item we just created
  const navItemRow = page.locator('tr', { hasText: navItemName });

  // Extract the text from the third cell's div in the cross site clone's row to get the folder name
  const navItemFolder = await navItemRow.locator('td:nth-child(3) > div').textContent();
  console.log('divText:', navItemFolder);

  // Delete the cross site clone: click delete, fill dialog with extracted text, and confirm
  await page.getByRole('row', { name: navItemName }).getByRole('link').nth(2).click();
  await page.getByRole('textbox').fill(navItemFolder ?? '');
  await page.getByRole('button', { name: 'OK' }).click();

  // Confirm the cross site clone is no longer visible
  await expect(page.getByText(navItemName)).toBeHidden();
  });