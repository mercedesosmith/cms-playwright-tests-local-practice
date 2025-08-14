import { test, expect } from '../../fixtures/custom-test';
import { navigateToSection } from '../../helpers/navigation-helpers';
import { PAGE_PATHS } from '../../constants/paths';

test('Tests Map Pubiliser by creating and deleting a map',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {

  // Use navigation-helpers and paths constants to navigate to MODULES > Map Publisher > Maps
  await navigateToSection(page, baseURL, PAGE_PATHS.MODULES.MAP_PUBLISHER.MAP);

  // // Check if "Automation Map" exists as a link or plain text
  // const linkExists = await page.getByRole('link', { name: 'Automation Map' }).isVisible().catch(() => false);
  // const textExists = await page.getByText('Automation Map', { exact: true }).isVisible().catch(() => false);

  // if (linkExists || textExists) {
  //   throw new Error('Automation Map exists in Title column.  Please clear data before running again.');
  // }

  // Creating a new map
  await page.getByRole('link', { name: 'Create New' }).click();
  // Generate a unique name
  const timestamp = new Date().toLocaleString('en-US', { hour12: true });
  const uniqueName = `Automation - Map ${timestamp}`;
  await page.locator('input[name="title"]').fill(uniqueName);
  await page.getByRole('button', { name: 'Save Changes' }).click();

  // Adding a marker group
  await page.getByText('Add', { exact: true }).click();
  await page.getByRole('link', { name: 'Add Panel' }).click();
  await page.getByRole('heading', { name: 'Panels' }).click();
  await page.getByRole('button', { name: 'Select' }).click();
  await page.locator('input[name="title"]').click();
  await page.locator('input[name="title"]').fill('Automation Marker Group');
  await page.getByRole('button', { name: 'Save Changes' }).click();

  // Verify marker group created
  await page.getByText('Group - Automation Marker Group', { exact: true }).click();

  // Adding a feed widget item
  await page.getByText('Add', { exact: true }).first().click();
  await page.waitForTimeout(1000);
  await page.getByRole('link', { name: 'Add Widget' }).click();
  await page.waitForTimeout(1000);
  await page.getByText('Collections').click();
  await page.waitForTimeout(3000);
  await page.getByText('Point Feed').click();
  await page.waitForTimeout(3000);
  await page.getByRole('button', { name: 'Select' }).click();
  await page.locator('select[name="feed"]').selectOption('plugins_listings_listings');
  await page.waitForTimeout(3000);

  //If statment check to make sure the dropdown populates correctly
  let foundNoMatches = false;
  for (let attempt = 0; attempt < 3; attempt++) {
      // Click the input to open the dropdown
      await page.locator('xpath=//body/div[2]/div[2]/div[2]/div[2]/div/form/div/div[1]/div/div/div/div/div/div/div/div/div[3]/div/div/div/ul/li/input').click();
      await page.waitForTimeout(2000);

      // Check if "No matches found" is present
      foundNoMatches = await page.locator('#select2-drop').getByText('No matches found').isVisible().catch(() => false);

      if (foundNoMatches) {
        // Send Escape to close the dropdown
        await page.keyboard.press('Escape');
        await page.waitForTimeout(500);
      } else {
        break; // No error, continue with the test
      }
  }

  if (foundNoMatches) {
    throw new Error('"No matches found" still present after 3 attempts. Ending test.');
  }

  //Sends value for specific listing
  await page.locator('xpath=//body/div[2]/div[2]/div[2]/div[2]/div/form/div/div[1]/div/div/div/div/div/div/div/div/div[3]/div/div/div/ul/li/input').fill('42629');
  await page.getByRole('option', { name: 'Riverviews - $ - American (42629)' }).click();
  await page.getByRole('button', { name: 'Save Changes' }).click();

  // Adding a map point
  await page.getByText('Add', { exact: true }).first().click();
  await page.getByRole('link', { name: 'Add Widget' }).click();
  await page.getByRole('cell', { name: 'Map Publisher' }).locator('span').click();
  await page.getByText('Map Point', { exact: true }).click();
  await page.getByRole('button', { name: 'Select' }).click();
  await page.locator('input[name="title"]').click();
  await page.locator('input[name="title"]').fill('Simpleview');
  await page.locator('xpath=//body/div[2]/div[2]/div[2]/div/form/div/div[1]/div/div/div/div/div/div/div/div/div[3]/div/div/div[1]/div[1]/div/div[2]/input').click();
  await page.locator('xpath=//body/div[2]/div[2]/div[2]/div/form/div/div[1]/div/div/div/div/div/div/div/div/div[3]/div/div/div[1]/div[1]/div/div[2]/input').fill('32.36941148500773'); 
  await page.locator('xpath=//body/div[2]/div[2]/div[2]/div/form/div/div[1]/div/div/div/div/div/div/div/div/div[3]/div/div/div[1]/div[2]/div/div[2]/input').click();
  await page.locator('xpath=//body/div[2]/div[2]/div[2]/div/form/div/div[1]/div/div/div/div/div/div/div/div/div[3]/div/div/div[1]/div[2]/div/div[2]/input').fill('-110.96660057430115');
  await page.getByRole('button', { name: 'Save Changes' }).click();

  // Verify feed and map point items exist in Map Builder preview
  await page.locator('iframe[name="previewFrame"]').contentFrame().getByRole('button', { name: '101 Riverviews' }).click();
  await page.locator('iframe[name="previewFrame"]').contentFrame().getByRole('button', { name: 'Hide Details' }).click();
  await page.locator('iframe[name="previewFrame"]').contentFrame().getByRole('button', { name: 'Simpleview' }).click();
  await page.locator('iframe[name="previewFrame"]').contentFrame().getByRole('button', { name: 'Hide Details' }).click();

  // Verify map title exists in Map Builder preview
  await page.locator('iframe[name="previewFrame"]').contentFrame().getByText(uniqueName).nth(1).click();

  // Publishes map
  await page.getByRole('button', { name: 'Publish' }).click();  

  // Verifies Automation Map exists in Maps
  await expect(page.getByRole('link', { name: uniqueName })).toBeVisible();

  // Deletes Automation Map
  await page.getByRole('row', { name: uniqueName }).getByRole('link').nth(2).click();
  await page.getByRole('button', { name: 'OK' }).click();

  // Verifies Automation Map no longer exists
  await expect(page.getByRole('link', { name: 'Automation Map' })).not.toBeVisible();
  await expect(page.getByText('Automation Map', { exact: true })).not.toBeVisible();
});