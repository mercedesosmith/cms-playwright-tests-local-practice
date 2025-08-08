import { test, expect } from '../../fixtures/custom-test';

test('Verifies submenu items and navigation to Field Builder and Redirects',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {

  // Navigate to Dashboard
  await page.goto(baseURL, { waitUntil: 'networkidle' });
  await page.getByRole('heading', { name: 'Tasks' }).waitFor({ state: 'visible' });
  await expect(page.getByRole('heading', { name: 'Tasks' })).toHaveText('Tasks');

  // Verify all items under Settings in the left nav
  await page.locator('css=.item:nth-child(6) > .primaryLabel').click();
  await expect(page.locator('css=.active > .titleSection > h2')).toHaveText('Settings');
  await expect(page.locator('css=.active > .items > .item:nth-child(1)')).toHaveText('Assets');
  await expect(page.locator('css=.active > .items > .item:nth-child(2)')).toHaveText('Backups');
  await expect(page.locator('xpath=//a[contains(text(),"CMS Tags")]')).toHaveText('CMS Tags');
  await expect(page.locator('css=.active > .items > .item:nth-child(4)')).toHaveText('Coupons');
  await expect(page.locator('css=.active > .items > .item:nth-child(5)')).toHaveText('Cron');
  await expect(page.locator('css=.active > .items > .item:nth-child(6)')).toHaveText('DTN');
  await expect(page.locator('css=.active > .items > .item:nth-child(7)')).toHaveText('Events');
  await expect(page.locator('css=.active > .items > .item:nth-child(8)')).toHaveText('Field Builder');
  await expect(page.locator('css=.active > .items > .item:nth-child(9)')).toHaveText('Listings');
  await expect(page.locator('css=.items:nth-child(2) > .item:nth-child(10)')).toHaveText('Nav');
  await expect(page.locator('css=.items:nth-child(2) > .item:nth-child(11)')).toHaveText('New Relic');
  await expect(page.locator('css=.items:nth-child(2) > .item:nth-child(12)')).toHaveText('Public Relations');
  await expect(page.locator('css=.items:nth-child(2) > .item:nth-child(13)')).toHaveText('Reporting');
  await expect(page.locator('css=.items:nth-child(2) > .item:nth-child(14)')).toHaveText('Search');
  await expect(page.locator('css=.items:nth-child(2) > .item:nth-child(15)')).toHaveText('Sites');
  await expect(page.locator('xpath=//a[contains(text(),"Tag Manager")]')).toHaveText('Tag Manager');
  await expect(page.locator('css=.items:nth-child(2) > .item:nth-child(17)')).toHaveText('Tasks');
  await expect(page.locator('css=.items:nth-child(2) > .item:nth-child(18)')).toHaveText('Test');
  await expect(page.locator('css=.items:nth-child(2) > .item:nth-child(19)')).toHaveText('Users');
  await expect(page.locator('css=.items:nth-child(2) > .item:nth-child(20)')).toHaveText('Visitors');
  await page.locator('css=.fa-wrench').click();

  // Verify navigation to Settings > Field Builder > Asset Library - Images
  await page.getByRole('button', { name: ' settings' }).click();
  await expect(page.locator('css=.active > .titleSection > h2')).toHaveText('Settings');
  await page.getByRole('link', { name: 'CMS Tags' }).click();
  await expect(page.locator('css=h1')).toHaveText('CMS Tags');
  await expect(page.locator('css=.button_core_create')).toBeVisible();
  await page.getByRole('button', { name: ' settings' }).click();
  await page.getByRole('button', { name: 'Field Builder ' }).click();
  await expect(page.locator('css=.active > .titleSection > h2')).toHaveText('Field Builder');
  await page.getByRole('link', { name: 'Asset Library - Images' }).click();
  await expect(page.locator('css=h1')).toHaveText('Fields');
  await expect(page.locator('css=.button_core_create')).toBeVisible();
  
  // Verify navigation to Settings > Sites > Primary > Redirects
  await page.getByRole('button', { name: ' settings' }).click();
  await page.getByRole('button', { name: 'Sites ' }).click();
  await expect(page.locator('css=.active > .titleSection > h2')).toHaveText('Sites');
  await page.getByRole('button', { name: 'Primary ' }).click();
  await expect(page.locator('css=.active > .titleSection > h2')).toHaveText('Primary');
  await page.getByRole('link', { name: 'Redirects' }).click();
  await expect(page.locator('css=h1')).toHaveText('Redirects');
  await expect(page.locator('css=.button_core_create')).toBeVisible();

  // Verify navigation to Settings > CMS Tags
  await page.getByRole('button', { name: ' settings' }).click();
  await page.getByRole('link', { name: 'CMS Tags' }).click();
  await expect(page.locator('css=h1')).toHaveText('CMS Tags');
  await expect(page.locator('css=.button_core_create')).toBeVisible();

  // Verify navigation to Settings > Users > Manage Users
  await page.getByRole('button', { name: ' settings' }).click();
  await page.getByRole('button', { name: 'Users ' }).click();
  await page.getByRole('link', { name: 'Manage Users' }).click();
  await expect(page.getByRole('heading', { name: 'Users' })).toBeVisible();

  // Verify navigation to Settings > Users > Manage Roles
  await page.getByRole('button', { name: ' settings' }).click();
  await page.getByRole('button', { name: 'Users ' }).click();
  await page.getByRole('link', { name: 'Manage Roles' }).click();
  await expect(page.getByRole('heading', { name: 'Roles' })).toBeVisible();
  
  // Return to Dashboard
  await page.getByRole('button', { name: 'home' }).click();
  await expect(page.getByRole('heading', { name: 'Tasks' })).toBeVisible();
});

