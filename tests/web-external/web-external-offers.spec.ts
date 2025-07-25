import { test, expect } from '../../fixtures/custom-test';

test('test external website offers @smoke', async ({ page, baseURL }) => {
  
  // Increase timeout to 180 seconds
  test.setTimeout(180000); 

  // Navigate directly to the home page using the baseURL
  await page.goto(baseURL, { waitUntil: 'networkidle' });
  await expect(page).toHaveTitle('Home');

  // Verify the "Coupons" link text is present
  await expect(page.getByRole('link', { name: 'Coupons' })).toHaveText('Coupons');

  // Click the "Coupons" link
  await page.getByRole('link', { name: 'Coupons' }).click();

  // Verify the "View:" text is present
  await expect(page.getByText('View:')).toBeVisible();

  // Verify the "Grid" link is present
  await expect(page.getByText('Grid')).toBeVisible();

  // Verify the "List" link is present
  await expect(page.getByText('List')).toBeVisible();

  // Verify the "Keyword" text is present
  await expect(page.getByText('Keyword')).toHaveText('Keyword');

  // Click the Keyword input field
  await page.getByRole('textbox', { name: 'Search' }).click();

  // Type "treat" into the Keyword input field
  await page.getByRole('textbox', { name: 'Search' }).fill('treat');

  // Press Enter in the Keyword input field
  await page.getByRole('textbox', { name: 'Search' }).press('Enter');

  // Verify the "Add Trip" button is present
  await expect(page.locator('css=.addTrip')).toBeVisible();

  // Click the "Add Trip" button
  await page.locator('css=.addTrip').click();

  // Verify the "Remove Trip" button is present
  await expect(page.locator('css=.removeTrip')).toBeVisible();

  // Click the "Remove Trip" button
  await page.locator('css=.removeTrip').click();

  // Verify the "Add Trip" button is present
  await expect(page.locator('css=.addTrip')).toBeVisible();

  // Verify the "Hot Nights Cool Treats" link is present
  await expect(page.getByRole('link', { name: 'Hot Nights Cool Treats', exact: true }).first()).toBeVisible();

  // Verify the "Buckhorn Exchange2" link is present
  await expect(page.getByRole('link', { name: 'Buckhorn Exchange2' }).first()).toBeVisible();

  // Verify the "Quick View" button is present
  await expect(page.getByRole('button', { name: 'Open quickview' }).first()).toBeVisible();

  // Click the "Quick View" button
  await page.getByRole('button', { name: 'Open quickview' }).first().click();

  // Verify the detail span element is present
  await expect(page.locator('#quickview-detail').getByText('Quick View')).toBeVisible();

  // Verify the "Hot Nights Cool Treats" coupon link is present
  await expect(page.locator('#quickview-detail').getByRole('link', { name: 'Hot Nights Cool Treats', exact: true })).toBeVisible();

  // Verify the "Buckhorn Exchange2" restaurant link is present
  await expect(page.locator('#quickview-detail').getByRole('link', { name: 'Buckhorn Exchange2' })).toBeVisible();

  // Verify the detail heading is present
  await expect(page.locator('#quickview-detail').getByRole('heading', { name: 'Hot Nights Cool Treats' })).toBeVisible();

  // Verify the detail link element is present
  await expect(page.locator('#quickview-detail').getByRole('link', { name: 'Hot Nights Cool Treats', exact: true })).toBeVisible();

  // Verify the close button is present
  await expect(page.getByRole('button', { name: 'close quickview' })).toBeVisible();

  // Click the detail heading link
  await page.locator('#quickview-detail').getByRole('link', { name: 'Hot Nights Cool Treats', exact: true }).click();

  // Verify the "Hot Nights Cool Treats" heading is present
  await expect(page.getByRole('heading', { name: 'Hot Nights Cool Treats' })).toBeVisible();

  // Verify the "Redeemable:" text is present
  await expect(page.getByText('Redeemable:')).toBeVisible();

  // Verify the "Print Coupon" link is present
  await expect(page.locator('xpath=//a[contains(.,\'Print Coupon\')]')).toBeVisible();

  // Verify the "Visit Website" link is present
  await expect(page.getByRole('link', { name: 'Visit Website' })).toBeVisible();

  // Verify the "Buckhorn Exchange2" link is present
  await expect(page.getByRole('link', { name: 'Buckhorn Exchange2' })).toBeVisible();

  // Verify the "About" button text is present
  await expect(page.getByRole('button', { name: 'About' })).toHaveText('About');

  // Verify the "Map" button is present
  await expect(page.getByRole('button', { name: 'Map' })).toBeVisible();

  // Verify the section heading is present
  await expect(page.locator('xpath=//div[@id=\'main-content\']/div/div/section/h2')).toBeVisible();

  // Verify the "Coupons" link is present
  await expect(page.getByRole('heading', { name: 'What\'s Nearby' })).toBeVisible();
});
