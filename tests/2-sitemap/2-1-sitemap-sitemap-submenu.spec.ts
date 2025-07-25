import { test, expect } from '../../fixtures/custom-test';

test('Navigates to sitemap submenu and verifies items',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {
  
  // Increase timeout to 180 seconds
  test.setTimeout(180000); 

  // Navigate directly to the home page using the baseURL
  await page.goto(baseURL, { waitUntil: 'networkidle' });

  // Wait for the home page to load and the "Tasks" heading to be visible
  await page.getByRole('heading', { name: 'Tasks' }).waitFor({ state: 'visible' });

  // Verify the "Tasks" text is present
  await expect(page.getByRole('heading', { name: 'Tasks' })).toHaveText('Tasks');

  // Click the Sitemap button in the left navigation using a role-based locator
  await page.getByRole('button', { name: ' sitemap' }).click();

  // Wait for the nav flyout to open so the Primary button is displayed
  await page.getByRole('button', { name: 'Primary ' }).waitFor({ state: 'visible' });

  // Verify that the h2 contains the text "Sitemap" using a role-based locator
  await expect(page.getByRole('heading', { name: 'Sitemap' })).toContainText('Sitemap');

  // Click the "Primary" item in the left navigation flyout
  await page.getByRole('button', { name: 'Primary ' }).click();

  // Verify that the h2 contains the text "Primary" using a role-based locator
  await expect(page.getByRole('heading', { name: 'Primary' })).toHaveText('Primary');

  // Click the "Main Navigation" link
  await page.getByRole('link', { name: 'Main Navigation' }).click();

  // Verify that the h1 contains the text "Primary: Main Navigation Navigation Section" using a role-based locator
  await expect(page.getByRole('heading', { name: 'Primary: Main Navigation Navigation Section' })).toHaveText('Primary: Main Navigation Navigation Section');

  // Verify that the "Create" button is visible using a role-based locator
  await expect(page.getByRole('link', { name: 'Create New' })).toBeVisible();

  // Verify the "Search" button is present
  await expect(page.getByRole('link', { name: 'Search' })).toBeVisible();

  // Click the "Search" button
  await page.getByRole('link', { name: 'Search' }).click();

  // Click the Keyword input field in the second column
  await page.locator('form').filter({ hasText: 'Keyword Site Name Primary' }).locator('input[name="keyword"]').click();

  // Type "home" into the input field
  await page.locator('form').filter({ hasText: 'Keyword Site Name Primary' }).locator('input[name="keyword"]').fill('home');

  // Click the filter button
  await page.getByRole('button', { name: 'Filter' }).click();

  // Scroll to the top of the page
  await page.evaluate(() => window.scrollTo(0, 0));

  // Verify the text "Home" is present in the first row of the table
  await expect(page.locator('css=.bodyRow:nth-child(1) > td:nth-child(2) > .cellWrapper')).toHaveText('Home');

  // Click the Sitemap button in the left nav
  await page.getByRole('button', { name: 'sitemap' }).click();

  // Click the "Primary" button in the left navigation flyout
  await page.getByRole('button', { name: 'Primary ' }).click();

  // Click the "Secondary Navigation" link
  await page.getByRole('link', { name: 'Secondary Navigation' }).click();

  // Verify the text "Primary: Secondary Navigation Navigation Section" is present in the h1
  await expect(page.getByRole('heading', { name: 'Primary: Secondary Navigation' })).toHaveText('Primary: Secondary Navigation Navigation Section');

  // Verify the "Create" button is present
  await expect(page.getByRole('link', { name: 'Create New' })).toBeVisible();

  // Verify the "Search" button is present
  await expect(page.getByRole('link', { name: 'Search' })).toBeVisible();

  // Click the Sitemap button
  await page.getByRole('button', { name: 'sitemap' }).click();

  // Wait for the nav flyout to open and the Primary button is displayed
  await page.getByRole('button', { name: 'Primary' }).waitFor({ state: 'visible' });
  
  // Click the Primary button in the left navigation flyout
  await page.getByRole('button', { name: 'Primary' }).click();

  // Click the "Footer Navigation" link
  await page.getByRole('link', { name: 'Footer Navigation' }).click();

  // Verify the text "Primary: Footer Navigation Navigation Section" is present in the h1
  await expect(page.getByRole('heading', { name: 'Primary: Footer Navigation' })).toHaveText('Primary: Footer Navigation Navigation Section');

  // Verify the "Create" button is present
  await expect(page.getByRole('link', { name: 'Create New' })).toBeVisible();

  // Verify the "Search" button is present
  await expect(page.getByRole('link', { name: 'Search' })).toBeVisible();

  // Click the Sitemap button
  await page.getByRole('button', { name: 'sitemap' }).click();

  // Click the Primary button in the left navigation flyout
  await page.getByRole('button', { name: 'Primary' }).click();

  // Click the "Microsites" link
  await page.getByRole('link', { name: 'Microsites' }).click();

  // Verify the text "Primary: Microsites Navigation Section" is present in the h1
  await expect(page.getByRole('heading', { name: 'Primary: Microsites' })).toHaveText('Primary: Microsites Navigation Section');

  // Verify the "Create" button is present
  await expect(page.getByRole('link', { name: 'Create New' })).toBeVisible();

  // Verify the "Search" button is present
  await expect(page.getByRole('link', { name: 'Search' })).toBeVisible();

  // Click the Sitemap button in the left navigation
  await page.getByRole('button', { name: 'sitemap' }).click();

  // Click the Primary button in the left navigation flyout
  await page.getByRole('button', { name: 'Primary' }).click();

  // Click the "Landing Pages" link
  await page.getByRole('link', { name: 'Landing Pages' }).click();

  // Verify the text "Primary: Landing Pages Navigation Section" is present in the h1
  await expect(page.getByRole('heading', { name: 'Primary: Landing Pages' })).toHaveText('Primary: Landing Pages Navigation Section');

  // Verify the "Create" button is present
  await expect(page.getByRole('link', { name: 'Create New' })).toBeVisible();

  // Verify the "Search" button is present
  await expect(page.getByRole('link', { name: 'Search' })).toBeVisible();

  // Click the Sitemap button
  await page.getByRole('button', { name: 'sitemap' }).click();

  // Click the Primary button in the left navigation flyout
  await page.getByRole('button', { name: 'Primary' }).click();

  // Click the "Campaigns" link
  await page.getByRole('link', { name: 'Campaigns' }).click();

  // Verify the text "Primary: Campaigns Navigation Section" is present in the h1
  await expect(page.getByRole('heading', { name: 'Primary: Campaigns Navigation' })).toHaveText('Primary: Campaigns Navigation Section');

  // Verify the "Create" button is present
  await expect(page.getByRole('link', { name: 'Create New' })).toBeVisible();

  // Verify the "Search" button is present
  await expect(page.getByRole('link', { name: 'Search' })).toBeVisible();

  // Click the Sitemap button
  await page.getByRole('button', { name: 'sitemap' }).click();

  // Click the Primary button in the left navigation flyout
  await page.getByRole('button', { name: 'Primary' }).click();

  // Click the "System" link
  await page.getByRole('link', { name: 'System' }).click();

  // Verify the text "Primary: System Navigation Section" is present in the h1
  await expect(page.getByRole('heading', { name: 'Primary: System Navigation' })).toHaveText('Primary: System Navigation Section');

  // Verify the "Create" button is present
  await expect(page.getByRole('link', { name: 'Create New' })).toBeVisible();

  // Verify the "Search" button is present
  await expect(page.getByRole('link', { name: 'Search', exact: true })).toBeVisible();

  // Click the Sitemap button
  await page.getByRole('button', { name: 'sitemap' }).click();

  // Click the multi button in the left navigation flyout
  await page.getByRole('button', { name: 'multi' }).click();

  // Click the second "Main Navigation" link
  await page.getByRole('link', { name: 'Main Navigation' }).click();

  // Verify the text "multi: Main Navigation Navigation Section" is present in the h1
  await expect(page.getByRole('heading', { name: 'multi: Main Navigation' })).toHaveText('multi: Main Navigation Navigation Section');

  // Verify the "Create" button is present
  await expect(page.getByRole('link', { name: 'Create New' })).toBeVisible();

  // Verify the "Search" button is present
  await expect(page.getByRole('link', { name: 'Search' })).toBeVisible();

  // Click the Sitemap button
  await page.getByRole('button', { name: 'sitemap' }).click();

  // Click the multi button in the left navigation flyout
  await page.getByRole('button', { name: 'multi' }).click();

  // Click the second "System" link
  await page.getByRole('link', { name: 'System' }).click();

  // Verify the text "multi: System Navigation Section" is present in the h1
  await expect(page.getByRole('heading', { name: 'multi: System Navigation' })).toHaveText('multi: System Navigation Section');

  // Verify the "Create" button is present
  await expect(page.getByRole('link', { name: 'Create New' })).toBeVisible();

  // Verify the "Search" button is present
  await expect(page.getByRole('link', { name: 'Search' })).toBeVisible();

  // Click the home button
  await page.getByRole('button', { name: 'home' }).click();

  // Verify the text "Tasks" is visible
  await expect(page.getByRole('heading', { name: 'Tasks' })).toBeVisible();
});