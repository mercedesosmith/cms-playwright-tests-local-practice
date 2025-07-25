import { test, expect } from '../../fixtures/custom-test';

test('Reports asset usage, creates a slide using the asset and rechecks usage',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {
  // Increase timeout to 180 seconds
  test.setTimeout(180000);

  // Navigate directly to the home page using the baseURL
  await page.goto(baseURL, { waitUntil: 'networkidle' });

  // Wait for the home page to load and the "Tasks" heading to be visible
  await page.waitForSelector('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3', { state: 'visible' });

  //Navigate to Image assets
  await page.getByRole('button', { name: ' assets' }).click();
  await page.getByRole('link', { name: 'Images' }).click();
  await page.locator('form').filter({ hasText: 'Keyword Asset Exists? Drag/' }).locator('input[name="keyword"]').click();
  await page.locator('form').filter({ hasText: 'Keyword Asset Exists? Drag/' }).locator('input[name="keyword"]').fill('Automation_image');
  await page.getByRole('button', { name: 'Filter' }).click();

  //View current asset usage 
  await page.getByRole('link', { name: '' }).click();
  await page.getByRole('link', { name: 'Where is this used?' }).click();
  // Only click if the text exists to avoid errors
  if (await page.getByText('There have been no items').isVisible().catch(() => false)) {
    await page.getByText('There have been no items').click();
  }
  if (await page.getByRole('link', { name: 'Back' }).isVisible().catch(() => false)) {
    await page.getByRole('link', { name: 'Back' }).click();
  }

  //Navigate to Slides
  await page.getByRole('button', { name: ' modules' }).click();
  await page.getByRole('button', { name: 'Collection Types ' }).click();
  await page.getByRole('link', { name: 'Slides', exact: true }).click();
  await page.getByRole('heading', { name: 'Collection Type: Slides' }).click();

  //Verify Automation Image Slide does not exist
    const textExists = await page.getByText('Automation Image - Slide', { exact: true }).isVisible().catch(() => false);

  if (textExists) {
    throw new Error('Automation Image - Slide.  Please clear data before running again.');
  }
  

  //Create new slide using "Automation_image"
  await page.getByRole('link', { name: 'Create New' }).click();
  await page.locator('input[name="title"]').fill('Automation Image - Slide');
  await page.getByRole('button', { name: 'images' }).click();
  await page.locator('form').filter({ hasText: 'Keyword Asset Exists? Drag/' }).locator('input[name="keyword"]').click();
  await page.locator('form').filter({ hasText: 'Keyword Asset Exists? Drag/' }).locator('input[name="keyword"]').fill('Automation_image');
  await page.getByRole('button', { name: 'Filter' }).click();
  await page.locator('xpath=//body/div[2]/div[2]/div[2]/div/div[4]/div[2]/div[2]/div/div/div[1]').hover();
  await page.getByRole('button', { name: 'Select' }).click();
  await page.locator('select[name="content_owner"]').selectOption('default');
  await page.getByRole('button', { name: 'Save Changes' }).click();

  //Verify slide created
  await expect(page.getByText('Automation Image - Slide')).toBeVisible();

  //Nav back to Home
  await page.getByRole('button', { name: ' home' }).click();

  //Clear reporting
  await page.getByRole('button', { name: ' settings' }).click();
  await page.getByRole('button', { name: 'Reporting ' }).click();
  await page.getByRole('link', { name: 'Relationships - Clear' }).click();
  await expect(page.getByText('deletedCount')).toBeVisible();
  await page.getByRole('button', { name: ' settings' }).click();
  await page.getByRole('button', { name: 'Reporting ' }).click();

  //Re-index reporting 
  await page.getByRole('link', { name: 'Relationships - Index (Full)' }).click();
  await page.getByText('[ { "model": "').click();

  //Navigate to Image assets 
  await page.getByRole('button', { name: ' assets' }).click();
  await page.getByRole('link', { name: 'Images' }).click();

  //Search for "Automation_image" in the Image assets
  await page.locator('form').filter({ hasText: 'Keyword Asset Exists? Drag/' }).locator('input[name="keyword"]').click();
  await page.locator('form').filter({ hasText: 'Keyword Asset Exists? Drag/' }).locator('input[name="keyword"]').fill('Automation_image');
  await page.getByRole('button', { name: 'Filter' }).click();

  //View "where is this used" for "Automation_image"
  await page.getByRole('link', { name: '' }).click();
  await page.getByRole('link', { name: 'Where is this used?' }).click();
  await page.getByRole('link', { name: 'Collection Type - Slides' }).click();
  await page.getByText('Automation Image - Slide').click();

  //Delete the slide
  await page.getByRole('link', { name: '' }).click();
  await page.getByRole('button', { name: 'OK' }).click();
  await page.getByRole('button', { name: ' assets' }).click();
  await page.getByRole('link', { name: 'Images' }).click();
  await page.locator('form').filter({ hasText: 'Keyword Asset Exists? Drag/' }).locator('input[name="keyword"]').click();
  await page.getByRole('button', { name: ' settings' }).click();

  //Clear reporting
  await page.getByRole('button', { name: 'Reporting ' }).click();
  await page.getByRole('link', { name: 'Relationships - Clear' }).click();
  await expect(page.getByText('deletedCount')).toBeVisible();

  //Re-index reporting
  await page.getByRole('button', { name: ' settings' }).click();
  await page.getByRole('button', { name: 'Reporting ' }).click();
  await page.getByRole('link', { name: 'Relationships - Index (Full)' }).click();
  await page.getByText('[ { "model": "').click();

  // Navigate to Image assets and search for "Automation_image"
  await page.getByRole('button', { name: ' assets' }).click();
  await page.getByRole('link', { name: 'Images' }).click();
  await page.locator('form').filter({ hasText: 'Keyword Asset Exists? Drag/' }).locator('input[name="keyword"]').click();
  await page.locator('form').filter({ hasText: 'Keyword Asset Exists? Drag/' }).locator('input[name="keyword"]').fill('Automation_image');
  await page.getByRole('button', { name: 'Filter' }).click();

  // View "where is this used" for "Automation_image"
  await page.getByRole('link', { name: '' }).click();
  await page.getByRole('link', { name: 'Where is this used?' }).click();
  await page.getByText('There have been no items').click();
  await page.getByRole('button', { name: ' home' }).click();

  // Navigate back to home
  await page.getByRole('button', { name: ' home' }).click();
});