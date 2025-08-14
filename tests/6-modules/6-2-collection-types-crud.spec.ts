import { test, expect } from '../../fixtures/custom-test';
import { navigateToSection } from '../../helpers/navigation-helpers';
import { PAGE_PATHS } from '../../constants/paths';

test('Verifies Browse Simple Fields exist on a new slide',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }, testInfo) => {
    testInfo.setTimeout(240000);

  // Use navigation-helpers and paths constants to navigate to MODULES > Collection Types > Slides
  await navigateToSection(page, baseURL, PAGE_PATHS.MODULES.COLLECTION_TYPES.SLIDES);

  // // Verify BSF Slide does not exist
  // const slideExists = await page.getByText('BSF Slide', { exact: true }).isVisible().catch(() => false);
  // const slideEditExists = await page.getByText('BSF Slide Edit', { exact: true }).isVisible().catch(() => false);
  
  // if (slideExists || slideEditExists) {
  //     throw new Error('A BSF Slide or BSF Slide Edit already exists. Please clear data before running again.');
  //   }
  
  //Creates new slide
  await page.getByRole('heading', { name: 'Collection Type: Slides' }).click();
  await page.getByRole('link', { name: 'Create New' }).click();
  // Generate a unique name
  const timestamp = new Date().toLocaleString('en-US', { hour12: true });
  const uniqueName = `Automation - BSF Slide ${timestamp}`;
  await page.locator('input[name="title"]').fill(uniqueName);

  //Fills out all fields
    await page.locator('textarea[name="description"]').fill('This is a BSF Slide test');
    await page.locator('div:nth-child(3) > .lightblue').click();
    await page.locator('select[name="type"]').selectOption('plugins_assets_link');
    await page.locator('xpath=//body/div[2]/div[2]/div[2]/div/div[2]/div/div/div[3]/div[2]/table/tbody/tr[1]/td[1]/div/div/div[1]/button').click();
    await page.locator('.onoffswitch-switch').click();
    await page.locator('.addItem-container > .cmsButton').first().click();
    await page.locator('xpath=//body/div[2]/div[2]/div[2]/div/div[4]/div[2]/table/tbody/tr[1]/td[2]/div/div/div/button').click();
    await page.locator('div:nth-child(7) > .columns > .itemsWrapper > .addItem-container > .cmsButton').click();    
    await page.locator('xpath=//body/div[2]/div[2]/div[2]/div/div[4]/div[2]/div[2]/div[1]/div/div[1]').hover();
    await page.getByRole('button', { name: 'Select' }).click();
    await page.locator('div:nth-child(8) > .columns > .itemsWrapper > .addItem-container > .cmsButton').click();
    await page.locator('xpath=//body/div[2]/div[2]/div[2]/div/div[4]/div[2]/table/tbody/tr[1]/td[2]/div/div/div/button').click();
    await page.locator('div:nth-child(9) > .columns > .itemsWrapper > .addItem-container > .cmsButton').click();
    await page.locator('xpath=//body/div[2]/div[2]/div[2]/div/div[4]/div[2]/table/tbody/tr[1]/td[2]/div/div/div/button').click();
    await page.locator('div:nth-child(10) > .columns > .itemsWrapper > .addItem-container > .cmsButton').click();
    await page.locator('xpath=/html/body/div[2]/div[2]/div[2]/div/div[4]/div[2]/table/tbody/tr[1]/td[2]/div/div/div/button').click();
    await page.locator('#s2id_autogen6').click();
    await page.keyboard.press('Enter');
    await page.locator('select[name="detail_type"]').selectOption('slide_test');
    await page.locator('select[name="content_owner"]').selectOption('default');
  
  //Saves Slide
  await page.getByRole('button', { name: 'Save Changes' }).click();

  //Verifies Slide exists
  await page.getByText(uniqueName).click();

  //Edits Slide and BSF fields
    // Find the row for the Slide and click the Edit button
    const slideRow1 = page.locator('tr', { hasText: uniqueName });
    await slideRow1.getByRole('link').first().click();
    await page.locator('input[name="title"]').click();
    // Append " - Edit" to the unique name
    const updatedName = `${uniqueName} - Edit`;
    await page.locator('input[name="title"]').fill(updatedName);
    await page.locator('textarea[name="description"]').click();
    await page.locator('textarea[name="description"]').fill('This is a BSF slide test edit');
    await page.getByRole('button', { name: 'Remove' }).click();
    await page.locator('.onoffswitch-switch').click();
    await page.getByText('DTN Ad Code').click();
    await page.getByRole('link', { name: '' }).first().click();
    await page.getByText('No items chosen. Browse to select from PR - Blog - Posts.').click();
    await page.getByRole('link', { name: '' }).first().click();
    await page.getByText('No items chosen. Browse to select from Asset Library - Images.').click();
    await page.getByRole('link', { name: '' }).first().click();
    await page.getByText('No items chosen. Browse to select from Asset Library - Videos.').click();
    await page.getByRole('link', { name: '' }).first().click();
    await page.getByText('No items chosen. Browse to select from Collection Type - Hero Slides.').click();
    await page.getByRole('link', { name: '' }).click();
    await page.getByText('No items chosen. Browse to select from Collection Type - Slides.').click();
    await page.getByRole('link', { name: '' }).click();
    await page.locator('select[name="detail_type"]').selectOption('');

  //Saves Changes
  await page.getByRole('button', { name: 'Save Changes' }).click();

  //Verifies Edited slide exists
  await page.getByText(updatedName).click();

  // Find the row for the Slide and click the Delete button
  const slideRow2 = page.locator('tr', { hasText: updatedName });
  await slideRow2.getByRole('link').nth(1).click();
  await page.getByRole('button', { name: 'OK' }).click();
  
  //Verifies slide has been deleted
  await expect(page.getByText(updatedName)).toBeHidden();
});
