import { test, expect } from '../../fixtures/custom-test';

test('Creates new CMS tag, adds to nav item, verifies it is applied and then deletes the tag',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {
  
  // Increase timeout to 180 seconds
  test.setTimeout(180000); 

  // Navigate directly to the home page using the baseURL
  await page.goto(baseURL, { waitUntil: 'networkidle' });

  // Wait for the home page to load and verify the "Tasks" heading is visible
  await page.waitForSelector('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3', { state: 'visible' });
  await expect(page.locator('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3')).toHaveText('Tasks');

  // Navigate to the "CMS Tags" section
  await page.getByRole('button', { name: 'settings' }).click();
  await page.getByRole('link', { name: 'CMS Tags' }).click();

  // Verify the "CMS Tags" title is present
  await expect(page.locator('xpath=//h1[contains(.,\'CMS Tags\')]')).toHaveText('CMS Tags');

  // Create a new CMS tag
  await expect(page.locator('xpath=//a[contains(text(),"Create New")]')).toHaveText('Create New');
  await page.locator('xpath=//a[contains(text(),"Create New")]').click();
  await expect(page.locator('xpath=//h1[contains(.,\'Create New CMS Tag\')]')).toHaveText('Create New CMS Tag');
  await page.locator('xpath=//input[@name=\'tag\']').click();
  await page.locator('xpath=//input[@name=\'tag\']').fill('00-automation tag');
  await page.getByRole('button', { name: 'Save Changes' }).click();

  // Verify the newly created tag is present
  await expect(page.locator('xpath=//td[2]/div[contains(text(),"00-automation tag")]')).toHaveText('00-automation tag');

  // Edit the CMS tag
  await page.getByRole('row', { name: '00-automation tag' }).getByRole('link').first().click();
  await page.locator('xpath=//input[@name=\'tag\']').fill('00-automation tag - edit');
  await page.getByRole('button', { name: 'Save Changes' }).click();

  // Verify the edited tag is present
  await expect(page.locator('xpath=//td[2]/div[contains(text(),"00-automation tag - edit")]')).toHaveText('00-automation tag - edit');

  // Navigate to the Main Navigation section
  await page.getByRole('button', { name: 'sitemap' }).click();
  await page.getByRole('button', { name: 'Primary' }).click();
  await page.getByRole('link', { name: 'Main Navigation' }).click();

  // Interact with the "QA Automation Test - Do" row
  await page.getByRole('row', { name: 'QA Automation Test - Do' }).getByRole('link').nth(1).click();

  // Expand the "CMS Tags" section
  await page.locator('div:nth-child(3) > .sectionLabel > .expander > i').first().click();

  // Verify the "CMS Tags" label is present
  await expect(page.locator('xpath=//label[contains(.,\'CMS Tags\')]')).toBeVisible();
  await expect(page.locator('xpath=//label[contains(.,\'CMS Tags\')]')).toHaveText('CMS Tags');

  // Open the dropdown and select the first option
  await page.locator('#s2id_autogen4').click();
  await page.getByRole('option', { name: '-automation tag - edit' }).click();
  await page.getByRole('button', { name: 'Save Changes' }).click();

  // Search for the tag
  await page.locator('xpath=//a[contains(text(),"Search")]').click();
  await page.locator('xpath=//div[9]/div/div/div/ul/li/input').click();
  await page.locator('xpath=//div[9]/div/div/div/ul/li/input').press('Enter');
  await page.locator('xpath=//button/span').click();

  // Verify the tag is present in the search results
  await expect(page.locator('xpath=//td[2]/div')).toHaveText('QA Automation Test - Do not move');

  // Navigate back to the "CMS Tags" section
  await page.getByRole('button', { name: 'settings' }).click();
  await page.getByRole('link', { name: 'CMS Tags' }).click();

  // Verify the edited tag is present
  await expect(page.locator('xpath=//td[2]/div[contains(text(),"00-automation tag - edit")]')).toHaveText('00-automation tag - edit');
  
  // Delete the tag
  await page.getByRole('row', { name: '00-automation tag - edit' }).getByRole('link').nth(1).click();

  // Confirm the deletion of the tag by clicking the "OK" button
  await page.getByRole('button', { name: 'OK' }).click();

  // Verify the tag is no longer present
  await expect(page.locator('css=.bodyRow:nth-child(1) > td:nth-child(2) > .cellWrapper')).not.toHaveText('00-automation tag - edit');

  // Navigate back to the home page
  await page.getByRole('button', { name: 'home' }).click();
  await expect(page.getByRole('heading', { name: 'Tasks' })).toBeVisible();
});
