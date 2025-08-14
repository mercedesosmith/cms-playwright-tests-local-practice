import { test, expect } from '../../fixtures/custom-test';
import { navigateToSection } from '../../helpers/navigation-helpers';
import { PAGE_PATHS } from '../../constants/paths';

test('Creates new CMS tag, adds to nav item, verifies it is applied and then deletes the tag',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {

  // Use navigation-helpers and paths constants to navigate to SETTINGS > CMS Tags
  await navigateToSection(page, baseURL, PAGE_PATHS.SETTINGS.TAGS);

  // Verify the "CMS Tags" title is present
  await expect(page.locator('xpath=//h1[contains(.,\'CMS Tags\')]')).toHaveText('CMS Tags');

  // Create a new CMS tag
  await expect(page.locator('xpath=//a[contains(text(),"Create New")]')).toHaveText('Create New');
  await page.locator('xpath=//a[contains(text(),"Create New")]').click();
  await expect(page.locator('xpath=//h1[contains(.,\'Create New CMS Tag\')]')).toHaveText('Create New CMS Tag');
  await page.locator('xpath=//input[@name=\'tag\']').click();
  // Generate a unique name by appending a readable timestamp
  const timestamp = new Date().toLocaleString('en-US', { hour12: true });
  const uniqueName = `* Automation - CMS Tag ${timestamp}`;
  await page.locator('xpath=//input[@name=\'tag\']').fill(uniqueName);
  await page.getByRole('button', { name: 'Save Changes' }).click();

  // Verify the newly created tag is present
  await expect(page.getByText(uniqueName)).toBeVisible();

  // Edit the CMS tag
  await page.getByRole('row', { name: uniqueName }).getByRole('link').first().click();
  // Append " - Edit" to the unique name
  const updatedName = `${uniqueName} - Edit`;
  await page.locator('xpath=//input[@name=\'tag\']').fill(updatedName);
  await page.getByRole('button', { name: 'Save Changes' }).click();

  // Verify the edited tag is present
  await expect(page.getByText(updatedName)).toBeVisible();

  // Use navigation-helpers and paths constants to navigate to SITEMAP > Primary > Main Navigation
  await navigateToSection(page, baseURL, PAGE_PATHS.SITEMAP.SITE_PRIMARY.SECTION_MAIN);

  // Interact with the "QA Automation Test - Do" row
  await page.getByRole('row', { name: 'QA Automation Test - Do' }).getByRole('link').nth(1).click();

  // Expand the "CMS Tags" section
  await page.locator('div:nth-child(3) > .sectionLabel > .expander > i').first().click();

  // Verify the "CMS Tags" label is present
  await expect(page.locator('xpath=//label[contains(.,\'CMS Tags\')]')).toBeVisible();
  await expect(page.locator('xpath=//label[contains(.,\'CMS Tags\')]')).toHaveText('CMS Tags');

  // Open the dropdown and select the first option
  await page.locator('#s2id_autogen4').click();
  await page.getByRole('option', { name: updatedName }).click();
  await page.getByRole('button', { name: 'Save Changes' }).click();

  // Search for the tag
  await page.locator('xpath=//a[contains(text(),"Search")]').click();
  await page.locator('xpath=//div[9]/div/div/div/ul/li/input').click();
  // await page.locator('xpath=//div[9]/div/div/div/ul/li/input').press('Enter');
  await page.locator('xpath=//div[9]/div/div/div/ul/li/input').type(updatedName);
  await page.locator('xpath=//div[9]/div/div/div/ul/li/input').press('Enter');
  await page.locator('xpath=//button/span').click();

   // Verify the tagged nav item is present in the search results
   await expect(page.locator('xpath=//td[2]/div')).toHaveText('QA Automation Test - Do not move');

  // Use navigation-helpers and paths constants to navigate to SETTINGS > CMS Tags
  await navigateToSection(page, baseURL, PAGE_PATHS.SETTINGS.TAGS);

  // Verify the edited tag is present
  await expect(page.getByText(updatedName)).toBeVisible();
  
  // Delete the tag
  await page.getByRole('row', { name: updatedName }).getByRole('link').nth(1).click();

  // Confirm the deletion of the tag by clicking the "OK" button
  await page.getByRole('button', { name: 'OK' }).click();

  // Verify the tag is no longer present
  await expect(page.getByText(updatedName)).toBeHidden();
});
