import { test, expect } from '../../fixtures/custom-test';

test('Verifies Modules submenu components part 2',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {

  // Navigate to Dashboard
  await page.goto(baseURL, { waitUntil: 'networkidle' });
  await page.getByRole('heading', { name: 'Tasks' }).waitFor({ state: 'visible' });
  await expect(page.getByRole('heading', { name: 'Tasks' })).toHaveText('Tasks');

  // Verify navigation to Modules > Map Publisher > Maps
  await page.locator('css=.fa-puzzle-piece').click();
  await page.locator('css=.active > .items > .item:nth-child(5)').click();
  await expect(page.locator('css=.active > .titleSection > h2')).toHaveText('Map Publisher');
  await page.locator('xpath=//a[contains(text(),"Maps")]').click();
  await expect(page.locator('css=h1')).toHaveText('Maps');
  await expect(page.locator('css=.button_core_create')).toBeVisible();

  // Verify navigation to Modules > Media Gallery > Galleries
  await page.locator('css=.fa-puzzle-piece').click();
  await page.locator('css=.active > .items > .item:nth-child(6)').click();
  await expect(page.locator('css=.active > .titleSection > h2')).toHaveText('Media Gallery');
  await page.locator('xpath=//a[contains(text(),"Galleries")]').click();
  await expect(page.locator('css=h1')).toHaveText('Galleries');
  await expect(page.locator('css=.button_core_create')).toBeVisible();

  // Verify navigation to Media Gallery > Albums
  await page.locator('css=.item:nth-child(4) > .primaryLabel').click();
  await page.locator('css=.active > .items > .item:nth-child(6)').click();
  await page.locator('xpath=//a[contains(text(),"Albums")]').click();
  await expect(page.locator('css=h1')).toHaveText('Albums');
  await expect(page.locator('css=.button_core_create')).toBeVisible();

  // Verify navigation to Media Gallery > Album Items
  await page.locator('css=.item:nth-child(4) > .primaryLabel').click();
  await page.locator('css=.active > .items > .item:nth-child(6)').click();
  await page.locator('xpath=//a[contains(text(),"Album Items")]').click();
  await expect(page.locator('css=h1')).toHaveText('Album Items');
  await expect(page.locator('css=.button_core_create')).toBeVisible();

  // Verify navigation to Modules > Collection Types > Slides
  await page.locator('css=.fa-puzzle-piece').click();
  await page.locator('css=.active > .items > .item:nth-child(3)').click();
  await expect(page.locator('css=.active > .titleSection > h2')).toHaveText('Collection Types');
  await page.getByRole('link', { name: 'Slides', exact: true }).click();
  await expect(page.locator('css=h1')).toHaveText('Collection Type: Slides');
  await expect(page.locator('css=.button_core_create')).toBeVisible();

  // Verify navigation to Modules > Public Relations > Blog > Posts
  await page.locator('css=.fa-puzzle-piece').click();
  await page.locator('css=.active > .items > .item:nth-child(7)').click();
  await expect(page.locator('css=.active > .titleSection > h2')).toHaveText('Public Relations');
  await page.getByRole('button', { name: 'Blog ', exact: true }).click();
  await expect(page.locator('css=.active > .titleSection > h2')).toHaveText('Blog');
  await page.getByRole('link', { name: 'Posts' }).click();
  await expect(page.locator('css=h1')).toHaveText('Blog Posts');
  await expect(page.locator('css=.button_core_create')).toBeVisible();

  // Return to Dashboard
  await page.getByRole('button', { name: 'home' }).click();
  await expect(page.getByRole('heading', { name: 'Tasks' })).toBeVisible();
});