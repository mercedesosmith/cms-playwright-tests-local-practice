import { test, expect } from '../../fixtures/custom-test';

test('Verifies Media Gallery functions by creating and deleting Album',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {

  // Increase timeout to 180 seconds
  test.setTimeout(180000); 

  // Navigate directly to the home page using the baseURL
  await page.goto(baseURL, { waitUntil: 'networkidle' });

  // Wait for the home page to load and the "Tasks" heading to be visible
  await page.waitForSelector('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3', { state: 'visible' });

  //Naviagte to Media Gallery Albums
  await page.getByRole('button', { name: ' modules' }).click();
  await page.getByRole('button', { name: 'Media Gallery ' }).click();
  await page.getByRole('link', { name: 'Albums' }).click();

  // Check if "Automation Album" exists
  const textExists = await page.getByText('Automation Album', { exact: true }).isVisible().catch(() => false);

  if (textExists) {
    throw new Error('Automation Album already exists.  Please clear data before running again.');
  }

  //Create new album
  await page.getByRole('link', { name: 'Create New' }).click();
  await page.locator('input[name="title"]').fill('Automation Album');
  await page.locator('textarea[name="description"]').click();
  await page.locator('textarea[name="description"]').fill('Album created for automation testing');
  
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
  await page.getByText('Automation Album').click();

  //Navigate to navItem and verify Album is available for use
  await page.getByRole('button', { name: ' sitemap' }).click();
  await page.getByRole('button', { name: 'Primary ' }).click();
  await page.getByRole('link', { name: 'Main Navigation' }).click();
  await page.getByRole('row', { name: '   QA Automation Test - Do' }).getByRole('link').first().click();
  await page.getByText('Add', { exact: true }).nth(2).click();
  await page.getByRole('link', { name: 'Add Widget' }).click();
  await page.getByRole('cell', { name: ' Media Gallery' }).locator('span').click();
  await page.getByRole('row', { name: 'Select Photo Album Display an album preview that opens up a the full album in an overlay', exact: true }).getByRole('button').click();
  await page.getByRole('link', { name: 'Choose...' }).click();
  await page.getByRole('option', { name: 'Automation Album' }).click();
  await page.getByRole('button', { name: 'Save Changes' }).click();

  //Verify album shows in Page Preview
  await page.locator('iframe[name="previewFrame"]').contentFrame().getByRole('button', { name: 'open album: Automation Album' }).click();
  await page.locator('iframe[name="previewFrame"]').contentFrame().getByText('</div>').contentFrame().getByRole('heading', { name: 'Flower & Butterfly' }).click();
  await page.locator('.contentArea > .item > .bar > .gearArea > .fa').click();
  await page.getByRole('link', { name: ' Remove' }).click();
  await page.getByRole('button', { name: 'Yes, I want to remove' }).click();  
  await page.getByRole('button', { name: 'Publish' }).click();
  await page.getByRole('button', { name: ' modules' }).click();
  await page.getByRole('button', { name: 'Media Gallery ' }).click();
  await page.getByRole('link', { name: 'Albums' }).click();
  await page.getByRole('row', { name: '   Automation Album' }).getByRole('link').nth(1).click();
  await page.getByRole('button', { name: 'OK' }).click();

  //Verifies Automation Album has been deleted
  await expect(page.getByText('Automation Album', { exact: true })).not.toBeVisible();
  
  //Navigates home
  await page.getByRole('button', { name: 'home' }).click();
  await page.getByRole('heading', { name: 'Tasks' }).click();
});