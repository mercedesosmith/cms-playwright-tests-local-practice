import { test, expect } from '../../fixtures/custom-test';

// Special logic to skip upload tests with Webkit (Safari) browser because it fails for image and video upload (works for document upload)
test('Asset Request Item CRUD',
  {
      tag: '@smoke'
  }, async ({ page, baseURL, browserName }) => {
  const environmentsToSkip = ['qa', 'staging', 'prod'];
  const isWebKit = browserName === 'webkit';
  const currentEnvironment = baseURL.includes('qa') ? 'qa' :
                          baseURL.includes('staging') ? 'staging' :
                          baseURL === 'https://rc.simpleviewcms.com/plugins/cms/login/?redirecturl=%2Fnav%2Fhome%2F' ? 'prod' :
                          'other';
    
  // Skip the test if the browser is WebKit and the environment is QA, Staging, or Prod
  test.skip(isWebKit && environmentsToSkip.includes(currentEnvironment), 
  `This test is not compatible with WebKit in ${currentEnvironment} environment.`);
  
  // Increase timeout to 180 seconds
  test.setTimeout(180000); 

  // Navigation to Asset Request module and start asset request item creation
  await page.goto(baseURL, { waitUntil: 'networkidle' });
  await page.waitForSelector('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3', { state: 'visible' });
  await page.getByRole('button', { name: ' modules' }).click();
  await page.getByRole('button', { name: 'Asset Request ' }).click();
  await page.getByRole('link', { name: 'Items' }).click();
  await page.getByRole('link', { name: 'Create New' }).click();
  await page.getByRole('button', { name: 'images' }).click();
  await page.getByRole('link', { name: 'Create New' }).click();

  // Create and upload new image asset for asset request item
  await expect(page.getByRole('heading', { name: 'Create New Asset Library:' })).toBeVisible;
  const timestamp = new Date().toLocaleString('en-US', { hour12: true });
  const uniqueName = `Automation - Asset Request Image ${timestamp}`;
  await page.locator('form').filter({ hasText: 'File Required Click on the' }).locator('input[name="title"]').fill(uniqueName);
  console.log(`Created asset with name: ${uniqueName}`);
  await page.locator('input[type="file"]').setInputFiles('./assets/asset-request-image.jpg');
  if (await page.getByRole('button', { name: 'Continue Uploading' }).isVisible()) {
    await page.getByRole('button', { name: 'Continue Uploading' }).click();
  }
  await page.locator('#imageThumb').waitFor({ state: 'visible' });
  await expect(page.locator('#imageThumb')).toBeVisible();
  await page.locator('select[name="content_owner"]').selectOption('default');
  await page.getByRole('button', { name: 'Save Changes' }).nth(1).click();

  // Add image to asset request item and set approval requirement
  const tileWrapper = page.locator('div.tileWrapper', {
    has: page.locator('div.titleRow', { hasText: uniqueName })
  });
  await tileWrapper.locator('div.imageRow').hover();
  await tileWrapper.locator('div.imageRow button:has-text("Select")').click();
  await page.locator('select[name="availability"]').selectOption('download_requires_approval');
  await page.getByRole('button', { name: 'Save Changes' }).click();

  // Verify asset request item creation and edit it
  await expect(page.getByText(uniqueName)).toBeVisible();
  await page.getByRole('row', { name: uniqueName }).getByRole('link').first().click();
  await page.locator('input[name="title"]').click();
  await page.locator('input[name="title"]').press('End');
  // Append " - Edit" to the unique name
    const updatedName = `${uniqueName} - Edit`;
  await page.locator('input[name="title"]').fill(updatedName);
  await expect(page.locator('select[name="availability"]')).toContainText('Download Now Requires Registration Requires Approval');
  await page.getByRole('button', { name: 'Save Changes' }).click();
  await expect(page.locator('tbody')).toContainText(updatedName);

  // Delete the asset request item
  await page.getByRole('row', { name: updatedName }).getByRole('link').nth(1).click();
  await page.getByRole('button', { name: 'OK' }).click();
  await expect(page.getByText(updatedName)).toBeHidden();

  // Archive and permanently delete the asset request image
  await page.getByRole('button', { name: ' assets' }).click();
  await page.getByRole('link', { name: 'Images' }).click();
  await page.locator(`div:has-text("${uniqueName}") .multiple > .fa`).first().click();
  await page.getByRole('link', { name: 'Archive' }).click();
  await page.getByRole('button', { name: 'OK' }).click();
  await expect(page.getByText(uniqueName)).toBeHidden();
  await page.locator('select[name="deleted"]').selectOption('true');
  await page.getByRole('button', { name: 'Filter' }).click();
  await expect(page.getByText(uniqueName)).toBeVisible();
  await page.locator(`div:has-text("${uniqueName}") .multiple > .fa`).first().click();
  await page.getByRole('link', { name: 'Delete' }).click();
  await page.getByRole('button', { name: 'OK' }).click();
  await expect(page.getByText(uniqueName)).toBeHidden();
});