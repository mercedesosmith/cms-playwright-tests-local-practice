import { test, expect } from '../../fixtures/custom-test';
import { navigateToSection } from '../../helpers/navigation-helpers';
import { PAGE_PATHS } from '../../constants/paths';

test('Create and verify a new Field Builder field in Asset Library - Images',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {

  // Use navigation-helpers and paths constants to navigate to SETTINGS > Field Builder > Asset Library - Images
  await navigateToSection(page, baseURL, PAGE_PATHS.SETTINGS.FIELD_BUILDER.ASSET_LIBRARY_IMAGES);
    
  // Create a new text type field in Field Builder
  await page.locator('xpath=//div[3]/div/div[3]/div/a').click();
  await page.locator('xpath=//input[@name=\'title\']').fill('Automation - Field Builder');
  await page.getByRole('combobox').selectOption('text');
  await page.locator('xpath=(//button[@type=\'submit\'])[2]').click();

  // ------------INTENTIONALLY LONG WAIT for Field Builder field to load in the background--------------
  await page.waitForTimeout(60000); // Pause for 30 seconds

  // Verify the newly created field
  await expect(page.locator('xpath=//tr[3]/td[2]/div')).toHaveText('Automation - Field Builder');

  // Use navigation-helpers and paths constants to navigate to ASSETS > Images
  await navigateToSection(page, baseURL, PAGE_PATHS.ASSET_LIBRARY.IMAGES);
  
  // Verify the newly created field appears on the image asset form
  await page.getByRole('link', { name: 'Create New' }).click();
  await page.locator('div:nth-child(3) > .sectionLabel > .expander > i').first().click();
  await expect(page.getByText('Automation - Field Builder')).toBeVisible();

  // Use navigation-helpers and paths constants to navigate to SETTINGS > Field Builder > Asset Library - Images
  await navigateToSection(page, baseURL, PAGE_PATHS.SETTINGS.FIELD_BUILDER.ASSET_LIBRARY_IMAGES);

  // Click the Edit button for the new Field Builder field
  await page.locator('tr').filter({ hasText: 'automation_field_builder' }).getByRole('link', { name: '' }).click();
  
  // Edit the name of the new Field Builder field
  await page.locator('input[name="title"]').click();
  await page.locator('input[name="title"]').fill('Automation - Field Builder - Edit');
  await page.getByRole('button', { name: 'Save Changes' }).click();
  await expect(page.locator('xpath=//tr[3]/td[2]/div')).toHaveText('Automation - Field Builder - Edit');
  await expect(page.getByText('Automation - Field Builder - Edit')).toBeVisible();

  // Use navigation-helpers and paths constants to navigate to ASSETS > Images
  await navigateToSection(page, baseURL, PAGE_PATHS.ASSET_LIBRARY.IMAGES);

  // Verify the edited field appears on the image asset form
  await page.getByRole('link', { name: 'Create New' }).click();
  await page.locator('div:nth-child(3) > .sectionLabel > .expander > i').first().click();
  await expect(page.getByText('Automation - Field Builder - Edit')).toBeVisible();

  // Use navigation-helpers and paths constants to navigate to SETTINGS > Field Builder > Asset Library - Images
  await navigateToSection(page, baseURL, PAGE_PATHS.SETTINGS.FIELD_BUILDER.ASSET_LIBRARY_IMAGES);

  // Click the Delete button for the new Field Builder field and confirm
  await page.locator('tr').filter({ hasText: 'automation_field_builder' }).getByRole('link', { name: '' }).click();
  await page.getByRole('button', { name: 'OK' }).click();

  // Verify field is deleted
  await expect(page.getByText('Automation - Field Builder - Edit')).not.toBeVisible();

  // Use navigation-helpers and paths constants to navigate to ASSETS > Images
  await navigateToSection(page, baseURL, PAGE_PATHS.ASSET_LIBRARY.IMAGES);

  // Verify the edited field appears on the image asset form
  await page.getByRole('link', { name: 'Create New' }).click();
  await page.locator('div:nth-child(3) > .sectionLabel > .expander > i').first().click();
  await expect(page.getByText('Automation - Field Builder - Edit')).not.toBeVisible();

  // Navigate back to the home page
  await page.getByRole('button', { name: 'home' }).click();
  await expect(page.locator('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3')).toHaveText('Tasks');

    // Use navigation-helpers and paths constants to navigate to HOME
    await navigateToSection(page, baseURL, PAGE_PATHS.HOME);
});
