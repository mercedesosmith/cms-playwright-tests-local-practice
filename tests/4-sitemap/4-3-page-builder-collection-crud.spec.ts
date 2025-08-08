import { test, expect } from '../../fixtures/custom-test';
import { navigateToSection } from '../../helpers/navigation-helpers';
import { PAGE_PATHS } from '../../constants/paths';

test('Adds listings feed collection to pageBuilder',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {

  // Use navigation-helpers and paths constants to navigate to SITEMAP > Primary > Main Navigation
  await navigateToSection(page, baseURL, PAGE_PATHS.SITEMAP.SITE_PRIMARY.SECTION_MAIN);
  
  // Verify the text "QA Automation Test - Do not move" is present
  await expect(page.locator('xpath=//tr[13]/td[2]/div')).toHaveText('QA Automation Test - Do not move');

  // Click the edit link for the row
  await page.getByRole('row', { name: 'QA Automation Test - Do' }).getByRole('link').first().click();

  // Navigate to the Collections section
  await page.locator('div:nth-child(3) > .columns > .allowContent > .addArea > .addButton').first().click();
  await page.getByRole('link', { name: 'Add Widget' }).click();
  await page.getByRole('cell', { name: ' Collections' }).locator('i').first().click();

  // Click the button to edit the widget
  await page.getByRole('row', { name: 'Select Slides Partial AMP Compliance', exact: true }).getByRole('button').click();
  await expect(page.locator('xpath=/html/body/div[2]/div[2]/div[2]/div[1]/h1')).toHaveText('Widget: Slides');
  await expect(page.locator('xpath=(.//*[normalize-space(text()) and normalize-space(.)=\'Widget: Slides\'])[2]/following::label[1]')).toHaveText('Template Required');

  // Select the "Call Out Tiles, 3 Across" template
  await page.locator('select[name="template"]').selectOption('custom_core_callout_tiles_3_across');
 
  // Enter the title
  await page.locator('xpath=//input[@name=\'templateData_title\']').fill('CGQA Slide');

  // Verify the "Feed" label is present
  await expect(page.locator('xpath=(.//*[normalize-space(text()) and normalize-space(.)=\'Required\'])[2]/following::span[1]')).toHaveText('Feed');

  // Select the Listings feed
  await page.getByRole('radio', { name: 'Feed' }).check();
  await page.locator('select[name="feed"]').selectOption('plugins_listings_listings');
  
  // Submit the form
  await page.getByRole('button', { name: 'Save Changes' }).click();

  // Verify the slide is visible in the preview pane
  await expect(page.locator('iframe[name="previewFrame"]').contentFrame().getByRole('heading', { name: 'CGQA Slide' })).toBeVisible();

  // Click to remove the newly added widget
  await page.locator('.contentArea > .item > .bar > .gearArea > .fa').first().click();
  await page.getByRole('link', { name: 'Remove' }).click();
  await page.getByRole('button', { name: 'Yes, I want to remove' }).click();

  // Verify the slide is removed
  await expect(page.locator('iframe[name="previewFrame"]').contentFrame().getByRole('heading', { name: 'CGQA Slide' })).not.toBeVisible();

  // Click the Exit button to close Page Builder
  await page.getByRole('button', { name: 'Exit' }).click();
  
  // Listen for the browser dialog event and confirm exit without saving
  page.on('dialog', async (dialog) => {
    console.log(`Dialog message: ${dialog.message()}`); // Log the dialog message
    await dialog.accept(); // Click "OK" to accept the dialog
  });

  // Use navigation-helpers and paths constants to navigate to HOME
  await navigateToSection(page, baseURL, PAGE_PATHS.HOME);
});
