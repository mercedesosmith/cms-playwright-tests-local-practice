import { test, expect } from '../../fixtures/custom-test';

test('test external website blog @smoke', async ({ page, baseURL }) => {
  
  // Increase timeout to 180 seconds
  test.setTimeout(180000); 

  // Navigate directly to the home page using the baseURL
  await page.goto(baseURL, { waitUntil: 'networkidle' });
  await expect(page).toHaveTitle('Home');
  await page.waitForTimeout(3000);

  // Hover over the "Modules" link to expose the "Blog" link
  await page.getByRole('link', { name: 'Modules' }).hover();
  await page.waitForTimeout(3000);

  // Wait for the "Blog" link to become visible
  await expect(page.getByRole('link', { name: 'Blog', exact: true })).toBeVisible();

  // Click the "Blog" link
  await page.getByRole('link', { name: 'Blog', exact: true }).click();
  
  // Verify the "Blog" page title or URL
  await expect(page).toHaveURL(/.*\/blog/);

  // Click the third blog post
  await page.locator('css=.blog-post h3 > a').nth(2).click();

  // Wait for the "Next Post" link to be visible
  await page.getByRole('link', { name: 'Next Post' }).waitFor({ state: 'visible' });

  // Click the "Next Post" link
  await page.getByRole('link', { name: 'Next Post' }).click();

  // Verify the "Previous Post" link is present // <--Commented out because link is not reliably present - not sure why yet
  await expect(page.getByRole('link', { name: 'Previous Post' })).toBeVisible();

  // Navigate to the "Previous Post"
  await page.getByRole('link', { name: 'Previous Post' }).click();

  //Note: The logo navigation test is commented out because the logo was removed from RC
  // await page.locator('xpath=//div/div/div/div/a/img').click();
  // await expect(page).toHaveTitle('Home');
});


