import { test, expect } from '../../fixtures/custom-test';

test('Create and verify a new Field Builder field in Asset Library - Images',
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

  // Navigate to the "Asset Library - Images" section in Field Builder
  await page.getByRole('button', { name: 'settings' }).click();
  await page.getByRole('button', { name: 'Field Builder' }).click();
  await page.getByRole('link', { name: 'Asset Library - Images' }).click();
  await expect(page.getByText('Asset Library - Images').nth(3)).toHaveText('Asset Library - Images');

  // Create a new text type field in Field Builder
  await page.locator('xpath=//div[3]/div/div[3]/div/a').click();
  await page.locator('xpath=//input[@name=\'title\']').fill('Automation - Field Builder');
  await page.getByRole('combobox').selectOption('text');
  await page.locator('xpath=(//button[@type=\'submit\'])[2]').click();

  // ------------INTENTIONALLY LONG WAIT for Field Builder field to load in the background--------------
  await page.waitForTimeout(30000); // Pause for 30 seconds

  // Verify the newly created field
  await expect(page.locator('xpath=//tr[3]/td[2]/div')).toHaveText('Automation - Field Builder');

  // Navigate to the Images section
  await page.getByRole('button', { name: 'assets' }).click();
  await page.getByRole('link', { name: 'Images' }).click();
  await expect(page.locator('xpath=//h1[contains(.,\'Asset Library: Images\')]')).toHaveText('Asset Library: Images');
  
  // Verify the newly created field appears on the image asset form
  await page.getByRole('link', { name: 'Create New' }).click();
  await page.locator('div:nth-child(3) > .sectionLabel > .expander > i').first().click();
  await expect(page.getByText('Automation - Field Builder')).toBeVisible();

  // Navigate to the "Asset Library - Images" section in Field Builder
  await page.getByRole('button', { name: 'settings' }).click();
  await page.getByRole('button', { name: 'Field Builder' }).click();
  await page.getByRole('link', { name: 'Asset Library - Images' }).click();
  await expect(page.getByText('Asset Library - Images').nth(3)).toHaveText('Asset Library - Images');

  // Click the Edit button for the new Field Builder field
  await page.locator('tr').filter({ hasText: 'automation_field_builder' }).getByRole('link', { name: '' }).click();
  
  // Edit the name of the new Field Builder field
  await page.locator('input[name="title"]').click();
  await page.locator('input[name="title"]').fill('Automation - Field Builder - Edit');
  await page.getByRole('button', { name: 'Save Changes' }).click();
  await expect(page.locator('xpath=//tr[3]/td[2]/div')).toHaveText('Automation - Field Builder - Edit');
  await expect(page.getByText('Automation - Field Builder - Edit')).toBeVisible();

  // Navigate back to the Images section
  await page.getByRole('button', { name: 'assets' }).click();
  await page.getByRole('link', { name: 'Images' }).click();
  await expect(page.locator('xpath=//h1[contains(.,\'Asset Library: Images\')]')).toHaveText('Asset Library: Images');

  // Verify the edited field appears on the image asset form
  await page.getByRole('link', { name: 'Create New' }).click();
  await page.locator('div:nth-child(3) > .sectionLabel > .expander > i').first().click();
  await expect(page.getByText('Automation - Field Builder - Edit')).toBeVisible();

  // Navigate to the "Asset Library - Images" section in Field Builder
  await page.getByRole('button', { name: 'settings' }).click();
  await page.getByRole('button', { name: 'Field Builder' }).click();
  await page.getByRole('link', { name: 'Asset Library - Images' }).click();
  await expect(page.getByText('Asset Library - Images').nth(3)).toHaveText('Asset Library - Images');

  // Click the Delete button for the new Field Builder field and confirm
  await page.locator('tr').filter({ hasText: 'automation_field_builder' }).getByRole('link', { name: '' }).click();
  await page.getByRole('button', { name: 'OK' }).click();

  // Verify field is deleted
  await expect(page.getByText('Automation - Field Builder - Edit')).not.toBeVisible();

  // Navigate back to the Asset Images section
  await page.getByRole('button', { name: 'assets' }).click();
  await page.getByRole('link', { name: 'Images' }).click();
  await expect(page.locator('xpath=//h1[contains(.,\'Asset Library: Images\')]')).toHaveText('Asset Library: Images');

  // Verify the edited field appears on the image asset form
  await page.getByRole('link', { name: 'Create New' }).click();
  await page.locator('div:nth-child(3) > .sectionLabel > .expander > i').first().click();
  await expect(page.getByText('Automation - Field Builder - Edit')).not.toBeVisible();

  // Navigate back to the home page
  await page.getByRole('button', { name: 'home' }).click();
  await expect(page.locator('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3')).toHaveText('Tasks');
});
