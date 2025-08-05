import { test, expect } from '../../fixtures/custom-test';

test('Verifies Modules submenu components - part 1',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {

  // Navigate to Dashboard
  await page.goto(baseURL, { waitUntil: 'networkidle' });
  await page.getByRole('heading', { name: 'Tasks' }).waitFor({ state: 'visible' });
  await expect(page.getByRole('heading', { name: 'Tasks' })).toHaveText('Tasks');

  // Verify navigation to Modules > Asset Request > Items
  await page.getByRole('button', { name: ' modules' }).click();
  await expect(page.getByRole('heading', { name: 'Modules' })).toHaveText('Modules');
  await page.getByRole('button', { name: 'Asset Request ' }).click();
  await page.getByRole('link', { name: 'Items' }).click();
  await expect(page.locator('css=h1')).toHaveText('Asset Request Items');
  await expect(page.locator('css=.button_core_create')).toBeVisible();

  // Verify navigation to Modules > Asset Request > Categories
  await page.getByRole('button', { name: ' modules' }).click();
  await page.getByRole('button', { name: 'Asset Request ' }).click();
  await page.getByRole('link', { name: 'Categories' }).click();
  await expect(page.locator('css=h1')).toHaveText('Asset Request Categories');
  await expect(page.locator('css=.button_core_create')).toBeVisible();

  // Verify navigation to Modules > Asset Request > Tags
  await page.getByRole('button', { name: ' modules' }).click();
  await page.getByRole('button', { name: 'Asset Request ' }).click();
  await page.getByRole('link', { name: 'Tags' }).click();
  await expect(page.locator('css=h1')).toHaveText('Asset Request Tags');
  await expect(page.locator('css=.button_core_create')).toBeVisible();

  // Verify navigation to Modules > Asset Request > Licenses
  await page.getByRole('button', { name: ' modules' }).click();
  await page.getByRole('button', { name: 'Asset Request ' }).click();
  await page.getByRole('link', { name: 'Licenses' }).click();
  await expect(page.locator('css=h1')).toHaveText('Asset Request Licenses');
  await expect(page.locator('css=.button_core_create')).toBeVisible();

  // Verify navigation to Modules > Asset Request > Requests
  await page.getByRole('button', { name: ' modules' }).click();
  await page.getByRole('button', { name: 'Asset Request ' }).click();
  await page.getByRole('link', { name: 'Requests' }).click();
  await expect(page.locator('css=h1')).toHaveText('Asset Requests');

  // Verify navigation to Modules > Auto Responder > Content
  await page.getByRole('button', { name: ' modules' }).click();
  await page.getByRole('button', { name: 'Auto Responder ' }).click();
  await expect(page.locator('css=.active > .titleSection > h2')).toHaveText('Auto Responder');
  await page.getByRole('link', { name: 'Content' }).click();
  await expect(page.locator('css=h1')).toHaveText('Auto Responder Content');
  await expect(page.locator('css=.button_core_create')).toBeVisible();

  // Verify navigation to Modules > Auto Responder > Links
  await page.getByRole('button', { name: ' modules' }).click();
  await page.getByRole('button', { name: 'Auto Responder ' }).click();
  await page.getByRole('link', { name: 'Links' }).click();
  await expect(page.locator('css=h1')).toHaveText('Auto Responder Links');
  await expect(page.locator('css=.button_core_create')).toBeVisible();

  // Return to Dashboard
  await page.getByRole('button', { name: 'home' }).click();
  await expect(page.getByRole('heading', { name: 'Tasks' })).toBeVisible();
});