import { test, expect } from '../../fixtures/custom-test';

test('test external website events @smoke', async ({ page, baseURL }) => {
  
  // Increase timeout to 180 seconds
  test.setTimeout(180000); 

  // Navigate directly to the home page using the baseURL
  await page.goto(baseURL, { waitUntil: 'networkidle' });
  await expect(page).toHaveTitle('Home');

  // Verify the "Events" link text is present
  await expect(page.getByRole('link', { name: 'Events', exact: true })).toHaveText('Events');

  // Click the "Events" link
  await page.getByRole('link', { name: 'Events', exact: true }).click();

  // Verify the "View:" text is present
  await expect(page.getByText('View:')).toHaveText('View:');

  // Verify the image element is present
  // await expect(page.locator('xpath=//div[@id=\'main-content\']/div/div/div[2]/div[2]/div/div/div/div/a/img')).toBeVisible();
  await expect(page.locator('#main-content > div > div > div.layout-container > div.content-map-wrapper > div > div.content.grid > div:nth-child(1) > div.image > a > img')).toBeVisible();
  
  // Verify the link element is present
  // await expect(page.locator('xpath=//div[@id=\'main-content\']/div/div/div[2]/div[2]/div/div/div/div/a/div/a')).toBeVisible();
  await expect(page.locator('#main-content > div > div > div.layout-container > div.content-map-wrapper > div > div.content.grid > div:nth-child(1) > div.image > a > div > a')).toBeVisible();

  // Verify the "Grid" link is present
  await expect(page.getByText('Grid')).toBeVisible();

  // Verify the "List" link is present
  await expect(page.getByText('List')).toBeVisible();

  // Verify the container element is present
  await expect(page.locator('.layout')).toBeVisible();

  // Click the Keyword input field again
  await page.getByRole('textbox', { name: 'Search' }).click();

  // Type "hack" into the Keyword input field
  await page.getByRole('textbox', { name: 'Search' }).fill('hack');

  // Press Enter in the Keyword input field
  await page.getByRole('textbox', { name: 'Search' }).press('Enter');

  // Click the search button
  await page.getByRole('button', { name: 'filter on keyword' }).click();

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

  // Verify the "Hackaton Events - Revenge of the Hack" link text is present
  await expect(page.getByRole('link', { name: 'Hackaton Events - Revenge of the Hack', exact: true })).toBeVisible();

  // Verify the "Quick View" button is present
  await expect(page.locator('#main-content > div > div > div.layout-container > div.content-map-wrapper > div > div.content.grid > div > div.info > div.bottom-actions > button')).toBeVisible();
  
  // Click the "Quick View" button
  await page.locator('#main-content > div > div > div.layout-container > div.content-map-wrapper > div > div.content.grid > div > div.info > div.bottom-actions > button').click();

  // Verify the detail span element is present
  await expect(page.locator('#quickview-detail div').filter({ hasText: 'Quick View' }).nth(1)).toBeVisible();

  // Verify the detail link element is present
  await expect(page.locator('#quickview-detail').getByRole('link', { name: 'Hackaton Events - Revenge of the Hack' }).locator('a')).toBeVisible();

  // Click the detail link element
  await page.locator('#quickview-detail').getByRole('link', { name: 'Hackaton Events - Revenge of the Hack' }).locator('a').click();

  // Verify the detail link element is present again
  await expect(page.locator('#quickview-detail').getByRole('link', { name: 'Hackaton Events - Revenge of the Hack' }).locator('a')).toBeVisible();

  // Click the detail link element again
  await page.locator('#quickview-detail').getByRole('link', { name: 'Hackaton Events - Revenge of the Hack' }).locator('a').click();

  // Verify the detail link element is present again
  await expect(page.locator('#quickview-detail').getByRole('link', { name: 'Hackaton Events - Revenge of the Hack' }).locator('a')).toBeVisible();

  // Verify the "Hackaton Events - Revenge of the Hack" link text is present again
  await expect(page.locator('#quickview-detail').getByRole('link', { name: 'Hackaton Events - Revenge of the Hack', exact: true })).toBeVisible();

  // Verify the detail icons are present
  await expect(page.getByRole('listitem').filter({ hasText: 'Recurring weekly' }).locator('em')).toBeVisible();
  await expect(page.getByRole('listitem').filter({ hasText: 'Testing Event Override' }).locator('i')).toBeVisible();
  await expect(page.getByRole('listitem').filter({ hasText: '$' }).locator('i')).toBeVisible();
  await expect(page.locator('.description-container > .fas')).toBeVisible();


  // Verify the close button icon is present
  await expect(page.getByRole('button', { name: 'close quickview' })).toBeVisible();

  // Click the close button icon
  await page.getByRole('button', { name: 'close quickview' }).click();

  // Click the "Hackaton Events - Revenge of the Hack" link
  await page.getByRole('link', { name: 'Hackaton Events - Revenge of the Hack', exact: true }).click();

  // Verify the "Hackaton Events - Revenge of the Hack" heading text is present
  await expect(page.getByRole('heading', { name: 'Hackaton Events - Revenge of' })).toHaveText('Hackaton Events - Revenge of the Hack');

  // Verify the "Time:" text is present
  await expect(page.getByText('Time:')).toHaveText('Time:');

  // Verify the "Recurrence:" text is present
  await expect(page.getByText('Recurrence:')).toHaveText('Recurrence:');

  // Verify the "About" button is present
  await expect(page.getByRole('button', { name: 'About' })).toBeVisible();

  // Verify the "Map" button is present
  await expect(page.getByRole('button', { name: 'Map' })).toBeVisible();

  // Verify the "What's Nearby" section heading is present
  await expect(page.getByRole('heading', { name: 'What\'s Nearby' })).toBeVisible();
});

