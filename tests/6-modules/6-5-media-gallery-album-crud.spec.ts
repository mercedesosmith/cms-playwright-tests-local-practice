import { test, expect } from '../../fixtures/custom-test';
import { navigateToSection } from '../../helpers/navigation-helpers';
import { PAGE_PATHS } from '../../constants/paths';

test('Verifies Media Gallery functions by creating and deleting Album',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {

  //Use navigation-helpers and paths constants to navigate to MODULES > Media Gallery > Albums
  await navigateToSection(page, baseURL, PAGE_PATHS.MODULES.MEDIA_GALLERY.ALBUMS);

  // //Check if "Automation Album" exists
  // const textExists = await page.getByText('Automation Album', { exact: true }).isVisible().catch(() => false);

  // if (textExists) {
  //   throw new Error('Automation Album already exists.  Please clear data before running again.');
  // }

  // Create a new album
  await page.getByRole('link', { name: 'Create New' }).click();
  // Generate a unique name
  const timestamp = new Date().toLocaleString('en-US', { hour12: true });
  const uniqueName = `* Automation - Album ${timestamp}`;
  await page.locator('input[name="title"]').fill(uniqueName);
  await page.locator('textarea[name="description"]').click();
  await page.locator('textarea[name="description"]').fill('Album created for automation testing');
  await page.getByRole('button', { name: 'Save Changes' }).click();
  
  // Find the row for the album and click the Edit button
  await page.getByRole('row', { name: uniqueName }).getByRole('link').first().click();
  
  //Adding album items
  await page.getByRole('button', { name: 'Browse' }).click();
  await page.locator('form').filter({ hasText: 'Keyword Tags Create Advanced' }).locator('input[name="keyword"]').click();
  await page.locator('form').filter({ hasText: 'Keyword Tags Create Advanced' }).locator('input[name="keyword"]').fill('flower');
  await page.getByRole('button', { name: 'Filter' }).click();
  await page.getByRole('row', { name: 'Select    3868x5639 Flower' }).getByRole('button').click();
  await page.getByRole('button', { name: 'Browse' }).click();
  await page.locator('form').filter({ hasText: 'Keyword Tags Create Advanced' }).locator('input[name="keyword"]').click();
  await page.locator('form').filter({ hasText: 'Keyword Tags Create Advanced' }).locator('input[name="keyword"]').fill('flower');
  await page.getByRole('button', { name: 'Filter' }).click();
  await page.getByRole('row', { name: 'Select    2448x3264 Puppy' }).getByRole('button').click();
  await page.getByRole('button', { name: 'Browse' }).click();
  await page.locator('form').filter({ hasText: 'Keyword Tags Create Advanced' }).locator('input[name="keyword"]').click();
  await page.locator('form').filter({ hasText: 'Keyword Tags Create Advanced' }).locator('input[name="keyword"]').fill('flower');
  await page.getByRole('button', { name: 'Filter' }).click();
  await page.getByRole('row', { name: 'Select    6016x4016 White' }).getByRole('button').click();

  //Saving album
  await page.getByRole('button', { name: 'Save Changes' }).click();
  
  //Verify Album exists
  await page.getByText(uniqueName).click();

  //Use navigation-helpers and paths constants to navigate to SITEMAP > Primary > Main Navigation
  await navigateToSection(page, baseURL, PAGE_PATHS.SITEMAP.SITE_PRIMARY.SECTION_MAIN);
  
  //Locate nav item, and verify Album is available for use
  await page.getByRole('row', { name: '   QA Automation Test - Do' }).getByRole('link').first().click();
  await page.getByText('Add', { exact: true }).nth(2).click();
  await page.getByRole('link', { name: 'Add Widget' }).click();
  await page.getByRole('cell', { name: ' Media Gallery' }).locator('span').click();
  await page.getByRole('row', { name: 'Select Photo Album Display an album preview that opens up a the full album in an overlay', exact: true }).getByRole('button').click();
  await page.getByRole('link', { name: 'Choose...' }).click();
  await page.getByRole('option', { name: uniqueName }).click();
  await page.getByRole('button', { name: 'Save Changes' }).click();

  //Verify album shows in Page Preview
  await page.locator('iframe[name="previewFrame"]').contentFrame().getByRole('button', { name: `open album: ${uniqueName}` }).click();
  await page.locator('iframe[name="previewFrame"]').contentFrame().getByText('</div>').contentFrame().getByRole('heading', { name: 'Flower & Butterfly' }).click();
  await page.locator('.contentArea > .item > .bar > .gearArea > .fa').click();
  await page.getByRole('link', { name: ' Remove' }).click();
  await page.getByRole('button', { name: 'Yes, I want to remove' }).click();  
  await page.getByRole('button', { name: 'Publish' }).click();
  await page.getByRole('button', { name: ' modules' }).click();
  await page.getByRole('button', { name: 'Media Gallery ' }).click();
  await page.getByRole('link', { name: 'Albums' }).click();
  await page.getByRole('row', { name: uniqueName }).getByRole('link').nth(1).click();
  await page.getByRole('button', { name: 'OK' }).click();

  //Verifies Automation Album has been deleted
  await expect(page.getByText(uniqueName, { exact: true })).not.toBeVisible();
});