import { test, expect } from '../../fixtures/custom-test';
import { navigateToSection } from '../../helpers/navigation-helpers';
import { PAGE_PATHS } from '../../constants/paths';

test('Create and verify a new Field Builder field in Asset Library - Images',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {

  // Use navigation-helpers and paths constants to navigate to SETTINGS > Field Builder > Asset Library - Images
  await navigateToSection(page, baseURL, PAGE_PATHS.SETTINGS.FIELD_BUILDER.ASSET_LIBRARY_IMAGES);
    
  // Create a new text type field in Field Builder for Asset Library - Images
  await page.locator('xpath=//div[3]/div/div[3]/div/a').click();
  // Generate a unique name by appending a readable timestamp
  const timestamp = new Date().toLocaleString('en-US', { hour12: true });
  const uniqueName = `Automation - FB ${timestamp}`;
  await page.locator('xpath=//input[@name=\'title\']').fill(uniqueName);
  await page.getByRole('combobox').selectOption('text');
  await page.locator('xpath=(//button[@type=\'submit\'])[2]').click();

  // ------------INTENTIONALLY LONG WAIT for Field Builder field to load in the background--------------
  await page.waitForTimeout(60000); // Pause for 60 seconds

  // Verify the newly created field
  await expect(page.locator('xpath=//tr[3]/td[2]/div')).toHaveText(uniqueName);

  // Use navigation-helpers and paths constants to navigate to ASSETS > Images
  await navigateToSection(page, baseURL, PAGE_PATHS.ASSET_LIBRARY.IMAGES);
  
  // Verify the newly created field appears on the image asset form
  await page.getByRole('link', { name: 'Create New' }).click();
  await page.locator('div:nth-child(3) > .sectionLabel > .expander > i').first().click();
  await expect(page.getByText(uniqueName)).toBeVisible();

  // Use navigation-helpers and paths constants to navigate to SETTINGS > Field Builder > Asset Library - Images
  await navigateToSection(page, baseURL, PAGE_PATHS.SETTINGS.FIELD_BUILDER.ASSET_LIBRARY_IMAGES);

  // Click the Edit button for the new Field Builder field
  await page.locator('tr').filter({ hasText: uniqueName }).getByRole('link', { name: '' }).click();
  
  // Edit the name of the new Field Builder field
  await page.locator('input[name="title"]').click();
  // Append " - Edit" to the unique name
  const updatedName = `${uniqueName} - Edit`;
  await page.locator('input[name="title"]').fill(updatedName);
  await page.getByRole('button', { name: 'Save Changes' }).click();
  await expect(page.locator('xpath=//tr[3]/td[2]/div')).toHaveText(updatedName);
  await expect(page.getByText(updatedName)).toBeVisible();

  // Use navigation-helpers and paths constants to navigate to ASSETS > Images
  await navigateToSection(page, baseURL, PAGE_PATHS.ASSET_LIBRARY.IMAGES);

  // Verify the edited field appears on the image asset form
  await page.getByRole('link', { name: 'Create New' }).click();
  await page.locator('div:nth-child(3) > .sectionLabel > .expander > i').first().click();
  await expect(page.getByText(updatedName)).toBeVisible();

  // Use navigation-helpers and paths constants to navigate to SETTINGS > Field Builder > Asset Library - Images
  await navigateToSection(page, baseURL, PAGE_PATHS.SETTINGS.FIELD_BUILDER.ASSET_LIBRARY_IMAGES);

  // Click the Delete button for the new Field Builder field and confirm
  await page.locator('tr').filter({ hasText: updatedName }).getByRole('link', { name: '' }).click();
  await page.getByRole('button', { name: 'OK' }).click();

  // Verify field is deleted
  await expect(page.getByText(updatedName)).not.toBeVisible();

  // Use navigation-helpers and paths constants to navigate to ASSETS > Images
  await navigateToSection(page, baseURL, PAGE_PATHS.ASSET_LIBRARY.IMAGES);

  // Verify the edited field no longer appears on the image asset form
  await page.getByRole('link', { name: 'Create New' }).click();
  await page.locator('div:nth-child(3) > .sectionLabel > .expander > i').first().click();
  await expect(page.getByText(updatedName)).not.toBeVisible();
});
