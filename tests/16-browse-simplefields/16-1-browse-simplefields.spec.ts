import { test, expect } from '../../fixtures/custom-test';

test('Verifies Browse Simple Fields exist on a new slide',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {
  
  // Increase timeout to 180 seconds
  test.setTimeout(180000); 

  // Navigate directly to the home page using the baseURL
  await page.goto(baseURL, { waitUntil: 'networkidle' });

  // Wait for the home page to load and the "Tasks" heading to be visible
  await page.waitForSelector('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3', { state: 'visible' });

  // Verify the "Tasks" text is present
  await expect(page.locator('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3')).toHaveText('Tasks');

  // Navigate to "Slides"
  await page.getByRole('button', { name: ' modules' }).click();
  await page.getByRole('button', { name: 'Collection Types ' }).click();
  await page.getByRole('link', { name: 'Slides', exact: true }).click();

  // Verify BSF Slide does not exist
  const slideExists = await page.getByText('BSF Slide', { exact: true }).isVisible().catch(() => false);
  const slideEditExists = await page.getByText('BSF Slide Edit', { exact: true }).isVisible().catch(() => false);
  
  if (slideExists || slideEditExists) {
      throw new Error('A BSF Slide or BSF Slide Edit already exists. Please clear data before running again.');
    }
  
  //Creates new slide
  await page.getByRole('heading', { name: 'Collection Type: Slides' }).click();
  await page.getByRole('link', { name: 'Create New' }).click();
  await page.locator('input[name="title"]').fill('BSF Slide');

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
  await page.getByText('BSF Slide').click();

  //Edits Slide and BSF fields
    await page.getByRole('row', { name: '   BSF Slide Asset Library' }).getByRole('link').first().click();
    await page.locator('input[name="title"]').click();
    await page.locator('input[name="title"]').fill('BSF Slide Edit');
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
  await page.getByText('BSF Slide Edit').click();

  //Deletes slide
  await page.locator('td:nth-child(5) > .cellWrapper').first().click();
  //await page.getByRole('row', { name: '   bsf slide edit No 07/03' }).getByRole('link').nth(1).click();
  await page.locator('xpath=/html/body/div[1]/div[3]/div/div[4]/div[2]/table/tbody/tr[1]/td[1]/div/div/div[1]/a[2]').click();
  await page.getByRole('button', { name: 'OK' }).click();
  
  //Verifies slide has been deleted
  await expect(page.locator('text=BSF Slide Edit, BSF Slide')).toHaveCount(0);

  // Navigate back to the home page
  await page.getByRole('button', { name: 'home' }).click();
  await expect(page.getByRole('heading', { name: 'Tasks' })).toBeVisible();
});
