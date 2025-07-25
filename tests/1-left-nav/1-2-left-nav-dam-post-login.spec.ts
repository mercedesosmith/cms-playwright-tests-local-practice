// This test file is designed to run against the CMS login page and verify various elements on the home page after logging in.
import { test, expect } from '../../fixtures/custom-test';

// Import and load environment variables from the .env file
import * as dotenv from 'dotenv';
dotenv.config();

test('Verifies Cloudinary login and DAM functionality',
  {
      tag: '@smoke'
  }, async ({ page, baseURL, context }) => {
  
  // Increase the test timeout to 180 seconds
  test.setTimeout(180000);

  // Navigate directly to the home page using the baseURL
  await page.goto(baseURL, { waitUntil: 'networkidle' });

  // Wait for the home page to load and the "Tasks" heading to be visible
  await page.waitForSelector('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3', { state: 'visible' });

  // Verify the "Tasks" text is present
  await expect(page.locator('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3')).toHaveText('Tasks');

  // Click the material symbols icon
  await page.locator('css=.material-symbols-outlined').click();

  // Click the "Sign in" link inside the iframe and wait for the new tab to open
  const [cloudinaryPage] = await Promise.all([
    context.waitForEvent('page'), // Wait for the new tab to open
    page.locator('#cloudinary_embed_container iframe').contentFrame().getByRole('link', { name: 'Sign in' }).click(),
  ]);

  // Wait for the new tab to load
  await cloudinaryPage.waitForLoadState('domcontentloaded');

  // Retrieve DAM credentials from environment variables
  const damUsername = process.env.DAM_USERNAME;
  const damPassword = process.env.DAM_PASSWORD;

  if (!damUsername || !damPassword) {
    throw new Error('Environment variables DAM_USERNAME and DAM_PASSWORD must be set.');
  }

  // Enter the DAM username into the "Email" textbox in the new tab
  await cloudinaryPage.getByRole('textbox', { name: 'Email:' }).fill(damUsername);

  // Enter the DAM password into the "Password" textbox in the new tab
  await cloudinaryPage.getByRole('textbox', { name: 'Password:' }).fill(damPassword);

  // Click the "LOG IN" button to log in to the DAM system
  await cloudinaryPage.getByRole('button', { name: 'LOG IN' }).click();
  await page.waitForTimeout(2000);

  // Close the Cloudinary tab after logging in
  await cloudinaryPage.close();
  await page.waitForTimeout(4000);

  // Switch back to the original tab
  await page.bringToFront();

  //Adds a pause while iframe loads
  await page.waitForTimeout(4000);

  // Select the iframe by its selector (e.g., id or CSS selector)
  const frame = page.frameLocator('#cloudinary_embed_container iframe');

  // Wait for "Media Library" text inside the iframe
  await expect(frame.locator('xpath=//body/div[1]/div/div/div[1]/div/div/div[3]/div/div/div/div[2]/div[1]')).toHaveText('Media Library');

  // Wait for "Assets" tab inside the iframe
  await expect(frame.locator('[data-test="tab-mediaLibraryAssets"]')).toBeVisible();

  // Wait for "Folders" tab inside the iframe
  await expect(frame.locator('[data-test="tab-mediaLibraryFolders"]')).toBeVisible();

  // Wait for "Upload" button inside the iframe
  await expect(frame.locator('[data-test="upload-btn"]')).toBeVisible();

  // Click the home icon
  await page.locator('css=.fa-home').click();

  // Verify the text "Tasks" is present again
  await expect(page.locator('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3')).toHaveText('Tasks');
});

