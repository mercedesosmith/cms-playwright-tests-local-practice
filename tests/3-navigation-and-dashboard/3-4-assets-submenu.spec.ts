import { test, expect } from '../../fixtures/custom-test';

test('Verifies Asset submenu components',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {

  // Navigate to Dashboard
  await page.goto(baseURL, { waitUntil: 'networkidle' });
  await page.getByRole('heading', { name: 'Tasks' }).waitFor({ state: 'visible' });
  await expect(page.getByRole('heading', { name: 'Tasks' })).toHaveText('Tasks');

  // Verify navigation to Assets > Documents
  await page.getByRole('button', { name: ' assets' }).click();
  await page.getByRole('heading', { name: 'Asset Library' }).waitFor({ state: 'visible' });
  await expect(page.getByRole('heading', { name: 'Asset Library' })).toHaveText('Asset Library');
  await page.locator('xpath=//a[@href="/nav/assets/documents/"]').click();
  await expect(page.locator('css=h1')).toHaveText('Asset Library: Documents');
  await expect(page.locator('css=.core_bulk_action_toggle')).toBeVisible();

  // Verify navigation to Assets > External Links
  await page.locator('css=.item:nth-child(3) > .primaryLabel').click();
  await page.locator('xpath=//a[@href="/nav/assets/links/"]').click();
  await expect(page.locator('css=h1')).toHaveText('Asset Library: External Links');
  await expect(page.locator('css=.button_core_create')).toBeVisible();

  // Verify navigation to Assets > Images
  await page.locator('css=.item:nth-child(3) > .primaryLabel').click();
  await page.locator('//a[@href="/nav/assets/images/"]').click();
  await expect(page.locator('css=h1')).toHaveText('Asset Library: Images');
  await expect(page.locator('css=.button_core_create')).toBeVisible();

  // Verify navigation to Assets > Videos
  await page.locator('css=.primaryNav > .item:nth-child(3)').click();
  await page.locator('xpath=//a[@href="/nav/assets/videos/"]').click();
  await expect(page.locator('css=h1')).toHaveText('Asset Library: Videos');
  await expect(page.locator('css=.button_core_create')).toBeVisible();
  await expect(page.locator('css=.core_bulk_action_toggle')).toBeVisible();

  // Return to Dashboard
  await page.getByRole('button', { name: 'home' }).click();
  await expect(page.getByRole('heading', { name: 'Tasks' })).toBeVisible();
});

