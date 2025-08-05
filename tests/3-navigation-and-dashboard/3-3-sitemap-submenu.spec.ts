import { test, expect } from '../../fixtures/custom-test';

test('Navigates to sitemap submenu and verifies items',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {

  // Navigate to Dashboard
  await page.goto(baseURL, { waitUntil: 'networkidle' });
  await page.getByRole('heading', { name: 'Tasks' }).waitFor({ state: 'visible' });
  await expect(page.getByRole('heading', { name: 'Tasks' })).toHaveText('Tasks');

  /* Primary Navigation Section
  -------------------------*/
  // Main Navigation verification
  await page.getByRole('button', { name: ' sitemap' }).click();
  await page.getByRole('button', { name: 'Primary ' }).waitFor({ state: 'visible' });
  await expect(page.getByRole('heading', { name: 'Sitemap' })).toContainText('Sitemap');
  await page.getByRole('button', { name: 'Primary ' }).click();
  await expect(page.getByRole('heading', { name: 'Primary' })).toHaveText('Primary');
  await page.getByRole('link', { name: 'Main Navigation' }).click();
  await expect(page.getByRole('heading', { name: 'Primary: Main Navigation Navigation Section' })).toHaveText('Primary: Main Navigation Navigation Section');
  await expect(page.getByRole('link', { name: 'Create New' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Search' })).toBeVisible();

  // Search functionality verification
  await page.getByRole('link', { name: 'Search' }).click();
  await page.locator('form').filter({ hasText: 'Keyword Site Name Primary' }).locator('input[name="keyword"]').click();
  await page.locator('form').filter({ hasText: 'Keyword Site Name Primary' }).locator('input[name="keyword"]').fill('home');
  await page.getByRole('button', { name: 'Filter' }).click();
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(page.locator('css=.bodyRow:nth-child(1) > td:nth-child(2) > .cellWrapper')).toHaveText('Home');

  /* Secondary Navigation Section
  -------------------------*/
  await page.getByRole('button', { name: 'sitemap' }).click();
  await page.getByRole('button', { name: 'Primary ' }).click();
  await page.getByRole('link', { name: 'Secondary Navigation' }).click();
  await expect(page.getByRole('heading', { name: 'Primary: Secondary Navigation' })).toHaveText('Primary: Secondary Navigation Navigation Section');
  await expect(page.getByRole('link', { name: 'Create New' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Search' })).toBeVisible();

  /* Footer Navigation Section
  -------------------------*/
  await page.getByRole('button', { name: 'sitemap' }).click();
  await page.getByRole('button', { name: 'Primary' }).waitFor({ state: 'visible' });
  await page.getByRole('button', { name: 'Primary' }).click();
  await page.getByRole('link', { name: 'Footer Navigation' }).click();
  await expect(page.getByRole('heading', { name: 'Primary: Footer Navigation' })).toHaveText('Primary: Footer Navigation Navigation Section');
  await expect(page.getByRole('link', { name: 'Create New' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Search' })).toBeVisible();

  /* Additional Navigation Sections
  -------------------------*/
  // Microsites verification
  await page.getByRole('button', { name: 'sitemap' }).click();
  await page.getByRole('button', { name: 'Primary' }).click();
  await page.getByRole('link', { name: 'Microsites' }).click();
  await expect(page.getByRole('heading', { name: 'Primary: Microsites' })).toHaveText('Primary: Microsites Navigation Section');
  await expect(page.getByRole('link', { name: 'Create New' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Search' })).toBeVisible();

  // Landing Pages verification
  await page.getByRole('button', { name: 'sitemap' }).click();
  await page.getByRole('button', { name: 'Primary' }).click();
  await page.getByRole('link', { name: 'Landing Pages' }).click();
  await expect(page.getByRole('heading', { name: 'Primary: Landing Pages' })).toHaveText('Primary: Landing Pages Navigation Section');
  await expect(page.getByRole('link', { name: 'Create New' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Search' })).toBeVisible();

  /* Multi Site Navigation
  -------------------------*/
  // Multi Main Navigation verification
  await page.getByRole('button', { name: 'sitemap' }).click();
  await page.getByRole('button', { name: 'multi' }).click();
  await page.getByRole('link', { name: 'Main Navigation' }).click();
  await expect(page.getByRole('heading', { name: 'multi: Main Navigation' })).toHaveText('multi: Main Navigation Navigation Section');
  await expect(page.getByRole('link', { name: 'Create New' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Search' })).toBeVisible();

  // Multi System Navigation verification
  await page.getByRole('button', { name: 'sitemap' }).click();
  await page.getByRole('button', { name: 'multi' }).click();
  await page.getByRole('link', { name: 'System' }).click();
  await expect(page.getByRole('heading', { name: 'multi: System Navigation' })).toHaveText('multi: System Navigation Section');
  await expect(page.getByRole('link', { name: 'Create New' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Search' })).toBeVisible();

  // Return to Dashboard
  await page.getByRole('button', { name: 'home' }).click();
  await expect(page.getByRole('heading', { name: 'Tasks' })).toBeVisible();
});