import { test, expect } from '../../fixtures/custom-test';

test('test external website listing @smoke', async ({ page, baseURL }) => {
  
  // Increase timeout to 180 seconds
  test.setTimeout(180000); 

  // Navigate directly to the home page using the baseURL
  await page.goto(baseURL, { waitUntil: 'networkidle' });
  await expect(page).toHaveTitle('Home');
  
// Verify the "Accommodations" link text is present
await expect(page.getByRole('link', { name: 'Accommodations' })).toHaveText('Accommodations');

// Click the "Accommodations" link
await page.getByRole('link', { name: 'Accommodations' }).click();

// Verify the "View:" text is present
await expect(page.getByText('View:')).toBeVisible();

// Verify the "Grid" link is present
await expect(page.getByText('Grid')).toBeVisible();

// Verify the "List" link is present
await expect(page.getByText('List')).toBeVisible();

// Verify the container element is present
 await expect(page.locator('.layout')).toBeVisible();

// Click the Keyword input field again
await page.getByRole('textbox', { name: 'Search' }).click();

// Type "nico" into the Keyword input field
await page.getByRole('textbox', { name: 'Search' }).fill('Nico');

// Press Enter in the Keyword input field
await page.getByRole('textbox', { name: 'Search' }).press('Enter');

// Click the search results container
await page.getByRole('button', { name: 'filter on keyword' }).click();

// Pause for 1 second
await page.waitForTimeout(1000);

// Verify the "The Nico Lanzillotta Hotel" link is present
await expect(page.getByRole('link', { name: 'The Nico Lanzillotta Hotel' }).nth(1)).toBeVisible();

// Click the "The Nico Lanzillotta Hotel" link
await page.getByRole('link', { name: 'The Nico Lanzillotta Hotel' }).nth(1).click();

// Verify the image element is present
await expect(page.locator('xpath=//picture/img')).toBeVisible();

// Click the image element
await page.locator('xpath=//picture/img').click();

// Verify the close button is present
await expect(page.getByRole('button', { name: 'Close' })).toBeVisible();

// Click the close button
await page.getByRole('button', { name: 'Close' }).click();

// Verify the "The Nico Lanzillotta Hotel" heading is present
await expect(page.getByRole('heading', { name: 'The Nico Lanzillotta Hotel' })).toBeVisible();

// Verify the "Test Address" text is present
await expect(page.getByText('Test Address')).toBeVisible();

// Verify the email link is present
await expect(page.getByRole('link', { name: 'nicolanzillotta@' })).toBeVisible();

// Verify the "Current Hours" text is present
await expect(page.getByText('Current Hours').first()).toBeVisible();

// Click the "Restaurants" link
await page.getByRole('link', { name: 'Restaurants' }).click();

// Verify the container element is present
await expect(page.locator('.layout')).toBeVisible();

// Verify the "View:" text is present
await expect(page.getByText('View:')).toBeVisible();

// Verify the "Grid" link is present
await expect(page.getByText('Grid')).toBeVisible();

// Verify the "List" link is present
await expect(page.getByText('List', { exact: true })).toBeVisible();

// Click the Keyword input field
await page.getByRole('textbox', { name: 'Search' }).click();

// Type "buckhorn" into the Keyword input field
await page.getByRole('textbox', { name: 'Search' }).fill('buckhorn');

// Press Enter in the Keyword input field
await page.getByRole('textbox', { name: 'Search' }).press('Enter');

// Click the search results container
await page.getByRole('button', { name: 'filter on keyword' }).click();

// Verify the "Buckhorn Exchange2" link is present
await expect(page.getByRole('link', { name: 'Buckhorn Exchange2', exact: true })).toBeVisible();

// Click the "Buckhorn Exchange2" link
await page.getByRole('link', { name: 'Buckhorn Exchange2', exact: true }).click();

// Verify the "Buckhorn Exchange2" heading is present
await expect(page.getByRole('heading', { name: 'Buckhorn Exchange2' })).toBeVisible();

// Verify the "10890 Osage Street" text is present
await expect(page.getByText('Osage Street')).toBeVisible();
});