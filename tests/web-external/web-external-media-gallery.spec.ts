import { test, expect } from '../../fixtures/custom-test';

test('test external website media gallery @smoke', async ({ page, baseURL }) => {
  
  // Increase timeout to 180 seconds
  test.setTimeout(180000); 

  // Navigate directly to the home page using the baseURL
  await page.goto(baseURL, { waitUntil: 'networkidle' });
  await expect(page).toHaveTitle('Home');

  // Hover over the "Modules" link
  await page.getByRole('link', { name: 'Modules' }).hover();

  // Click the "Media Gallery" link
  await page.getByRole('link', { name: 'Media Gallery' }).click();

  // Verify the title is "Media Gallery"
  await expect(page).toHaveTitle('Media Gallery');

  // Click on the first h3 element
  await page.locator('xpath=//h3').first().click();

  // Verify the left chevron icon is present
  await expect(page.locator('css=.fa-chevron-left')).toBeVisible();

  // Verify the right chevron icon is present
  await expect(page.locator('css=.fa-chevron-right')).toBeVisible();

  // Click the right chevron icon
  await page.locator('css=.fa-chevron-right').click();

  // Click the left chevron icon
  await page.locator('css=.fa-chevron-left').click();

  // Navigate directly to the Media Gallery page
  await page.goto(`${baseURL}/media-gallery`);

  // Verify the title is "Media Gallery"
  await expect(page).toHaveTitle('Media Gallery');
});
