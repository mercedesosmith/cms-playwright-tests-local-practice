import { test, expect } from '../../fixtures/custom-test';
import { navigateToSection } from '../../helpers/navigation-helpers';
import { PAGE_PATHS } from '../../constants/paths';

test('Verifies presence of Save And New button in applicable areas',
  {
    tag: '@smoke'
  }, async ({ page, baseURL }) => {

  // Use navigation-helpers and paths constants to navigate to ASSETS > Documents
  await navigateToSection(page, baseURL, PAGE_PATHS.ASSET_LIBRARY.DOCUMENTS);

  // Verify Save and New button
  await page.click('xpath=//div[3]/div/div[3]/div/a');
  await expect(page.locator('xpath=//button[2]/span')).toHaveText('Save and New');

  // Use navigation-helpers and paths constants to navigate to ASSETS > External Links
  await navigateToSection(page, baseURL, PAGE_PATHS.ASSET_LIBRARY.EXTERNAL_LINKS);

  // Verify Save and New button
  await page.click('xpath=//div[3]/div/div[3]/div/a');
  await expect(page.locator('xpath=//button[2]/span')).toHaveText('Save and New');

  // Use navigation-helpers and paths constants to navigate to ASSETS > Images
  await navigateToSection(page, baseURL, PAGE_PATHS.ASSET_LIBRARY.IMAGES);

  // Verify Save and New button
  await page.click('xpath=//div[3]/div/div[3]/div/a');
  await expect(page.locator('xpath=//button[2]/span')).toHaveText('Save and New');

  // Use navigation-helpers and paths constants to navigate to ASSETS > Videos
  await navigateToSection(page, baseURL, PAGE_PATHS.ASSET_LIBRARY.VIDEOS);

  // Verify Save and New button
  await page.click('xpath=//div[3]/div/div[3]/div/a');
  await expect(page.locator('xpath=//button[2]/span')).toHaveText('Save and New');

  // Use navigation-helpers and paths constants to navigate to MODULES > Collection Types > Hero Slides
  await navigateToSection(page, baseURL, PAGE_PATHS.MODULES.COLLECTION_TYPES.HERO_SLIDES);

  // Verify Save and New button
  await page.click('xpath=//div[3]/div/div[3]/div/a');
  await expect(page.locator('xpath=//button[2]/span')).toHaveText('Save and New');

  // Use navigation-helpers and paths constants to navigate to MODULES > Collection Types > Slides
  await navigateToSection(page, baseURL, PAGE_PATHS.MODULES.COLLECTION_TYPES.SLIDES);

  // Verify Save and New button
  await page.click('xpath=//div[3]/div/div[3]/div/a');
  await expect(page.locator('css=.button_core_submit_and_new')).toHaveText('Save and New');

  // Use navigation-helpers and paths constants to navigate to SETTINGS > Sites > Primary > Redirects
  await navigateToSection(page, baseURL, PAGE_PATHS.SETTINGS.SITES.PRIMARY.REDIRECTS);

  // Verify Save and New button
  await page.click('xpath=//div[3]/div/div[3]/div/a');
  await expect(page.locator('xpath=//button[2]')).toHaveText('Save and New');
  
  // Use navigation-helpers and paths constants to navigate to MODULES > Media Gallery > Galleries
  await navigateToSection(page, baseURL, PAGE_PATHS.MODULES.MEDIA_GALLERY.GALLERIES);

  // Verify Save and New button
  await page.click('xpath=//div[3]/div/div[3]/div/a');
  await expect(page.locator('xpath=//button[2]')).toHaveText('Save and New');

  // Use navigation-helpers and paths constants to navigate to MODULES > Media Gallery > Albums
  await navigateToSection(page, baseURL, PAGE_PATHS.MODULES.MEDIA_GALLERY.ALBUMS);

  // Verify Save and New button
  await page.click('xpath=//div[3]/div/div[3]/div/a');
  await expect(page.locator('xpath=//button[2]')).toHaveText('Save and New');
});

test('Verifies functionality of Save And New button',
  {
    tag: '@smoke'
  }, async ({ page, baseURL }) => {

// Use navigation-helpers and paths constants to navigate to MODULES > Media Gallery > Album Items
await navigateToSection(page, baseURL, PAGE_PATHS.MODULES.MEDIA_GALLERY.ALBUM_ITEMS);

// Verify Save and New button
await page.click('xpath=//div[3]/div/div[3]/div/a');
await expect(page.locator('xpath=//button[2]/span')).toHaveText('Save and New');
// Create an album item
await page.getByRole('button', { name: 'images' }).click();
await page.locator('form').filter({ hasText: 'Keyword Asset Exists? Drag/' }).locator('input[name="keyword"]').click();
await page.locator('form').filter({ hasText: 'Keyword Asset Exists? Drag/' }).locator('input[name="keyword"]').fill('automation');
await page.getByRole('button', { name: 'Filter' }).click();
// Add image to album item
const tileWrapper = page.locator('div.tileWrapper', {
  has: page.locator('div.titleRow', { hasText: 'Automation_image' })
});
await Promise.all([
  tileWrapper.locator('div.imageRow').hover(),
  tileWrapper.locator('div.imageRow button:has-text("Select")').waitFor({ state: 'visible', timeout: 5000 })
]);
await tileWrapper.locator('div.imageRow button:has-text("Select")').click();
await expect(page.locator('body')).toContainText('Automation_image');
// Give album item a unique name
const timestamp = new Date().toLocaleString('en-US', { hour12: true });
const uniqueName = `Automation - Save and New ${timestamp}`;
await page.locator('input[name="title"]').fill(uniqueName);
await page.getByRole('button', { name: 'Save and New' }).click();
// Verify that the Save and New button clears the form
await expect(page.locator('input[name="title"]')).toHaveValue('');
await page.getByRole('button', { name: 'Cancel' }).click();
// Verify that the Save and New button saved the original album item
await page.locator('form').filter({ hasText: 'Keyword Tags Create Advanced' }).locator('input[name="keyword"]').click();
await page.locator('form').filter({ hasText: 'Keyword Tags Create Advanced' }).locator('input[name="keyword"]').fill(uniqueName);
await page.getByRole('button', { name: 'Filter' }).click();
// Delete the album item
await page.getByRole('row', { name: uniqueName }).getByRole('link').nth(1).click();
await page.getByRole('button', { name: 'OK' }).click();
await expect(page.getByText(uniqueName)).toBeHidden();
});