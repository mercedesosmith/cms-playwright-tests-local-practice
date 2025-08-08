import { test, expect } from '../../fixtures/custom-test';
import { navigateToSection } from '../../helpers/navigation-helpers';
import { PAGE_PATHS } from '../../constants/paths';

test('Adds events list view widget to pageBuilder',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {

// Use navigation-helpers and paths constants to navigate to SITEMAP > Primary > Main Navigation
await navigateToSection(page, baseURL, PAGE_PATHS.SITEMAP.SITE_PRIMARY.SECTION_MAIN);
     
// Verify the nav item titled with text "QA Automation Test - Do not move" is present
await expect(page.locator('xpath=//tr[13]/td[2]/div')).toHaveText('QA Automation Test - Do not move');
 
// Click the edit link for the row to go to Page Builder
await page.getByRole('row', { name: 'QA Automation Test - Do' }).getByRole('link').first().click();
 
// Click the "Add" button to open the widget selection menu
await page.getByText('Add', { exact: true }).nth(2).click();

// Click the "Add Widget" link to start adding a new widget
await page.getByRole('link', { name: 'Add Widget' }).click();

// Select the "Events" widget from the list
await page.getByRole('cell', { name: ' Events', exact: true }).locator('span').click();

// Click the button to select the "List View" layout for the Events widget
await page.getByRole('row', { name: 'Select Layout - List View Add a list of events', exact: true }).getByRole('button').click();

// Open the dropdown to select the "Default" option
await page.locator('#s2id_autogen1').getByRole('list').click();

// Select the "Default" option from the dropdown
await page.getByRole('option', { name: 'Default', exact: true }).click();

// Save the changes made to the widget
await page.getByRole('button', { name: 'Save Changes' }).click();

// Switch to the iframe and verify the "Keyword" text is visible
await page.locator('iframe[name="previewFrame"]').contentFrame().getByText('Keyword').waitFor({ state: 'visible' });

// Click the "List" link
await page.locator('iframe[name="previewFrame"]').contentFrame().getByText('List').click();

// Click to remove the widget 
await page.locator('.contentArea > .item > .bar > .gearArea > .fa').first().click();
await page.getByRole('link', { name: ' Remove' }).click();
await page.getByRole('button', { name: 'Yes, I want to remove' }).click();

// Switch to the iframe and verify the "Keyword" text is no longer visible
await page.locator('iframe[name="previewFrame"]').contentFrame().getByText('Keyword').waitFor({ state: 'detached' });

// Click the Exit button to close Page Builder
await page.getByRole('button', { name: 'Exit' }).click();

// Listen for the browser dialog event and confirm exit without saving
page.on('dialog', async (dialog) => {
console.log(`Dialog message: ${dialog.message()}`); // Log the dialog message
await dialog.accept(); // Click "OK" to accept the dialog
});

// Navigate back to the Home page
await page.getByRole('button', { name: 'home' }).click();
});
