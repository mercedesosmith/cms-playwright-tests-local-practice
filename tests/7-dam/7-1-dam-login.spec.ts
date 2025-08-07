import { test, expect } from '../../fixtures/custom-test';
import { navigateToSection } from '../../helpers/navigation-helpers';
import { PAGE_PATHS } from '../../constants/paths';

// Import and load environment variables from the .env file
import * as dotenv from 'dotenv';
dotenv.config();

test('Verifies Cloudinary login and DAM functionality',
  {
      tag: '@smoke'
  }, async ({ page, baseURL, context }) => {
  
  // Use navigation-helpers and paths constants to navigate to HOME
  await navigateToSection(page, baseURL, PAGE_PATHS.HOME);

  // Click DAM in the left nav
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

  // Use navigation-helpers and paths constants to navigate to HOME
  await navigateToSection(page, baseURL, PAGE_PATHS.HOME);
});

