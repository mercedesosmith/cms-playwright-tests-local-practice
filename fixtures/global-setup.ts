import { chromium, firefox, webkit, FullConfig } from '@playwright/test';
require('dotenv').config(); // Load environment variables from .env

const environments = {
  qa: 'https://rc.qa.simpleviewcms.com/plugins/cms/login/?redirecturl=%2Fnav%2Fhome%2F',
  staging: 'https://rc.staging.simpleviewcms.com/plugins/cms/login/?redirecturl=%2Fnav%2Fhome%2F',
  prod: 'https://rc.simpleviewcms.com/plugins/cms/login/?redirecturl=%2Fnav%2Fhome%2F',
};

async function globalSetup(config: FullConfig) {
  for (const project of config.projects) {
    // Determine the browser type for the project
    const browserType = project.use?.browserName || 'chromium';
    const browser = await (
      browserType === 'firefox'
        ? firefox
        : browserType === 'webkit'
        ? webkit
        : chromium
    ).launch();

    const context = await browser.newContext();
    const page = await context.newPage();

    // Determine the environment based on the project name
    const projectName = project.name;
    const env = projectName.includes('qa')
      ? 'qa'
      : projectName.includes('staging')
      ? 'staging'
      : 'prod';

    const loginURL = environments[env];

    // Use URL constructor to extract the base domain
    const baseDomain = new URL(loginURL).origin;

    // Append the home page path to the base domain
    const baseURL = `${baseDomain}/nav/home/`;

    // Navigate to the login page
    await page.goto(loginURL, { waitUntil: 'networkidle' });
    console.log(`[${projectName}] Navigated to login page: ${loginURL}`);

    // Perform login
    if (!process.env.CMS_USERNAME || !process.env.CMS_PASSWORD) {
      console.error(`[${projectName}] ERROR: CMS_USERNAME or CMS_PASSWORD is not set.`);
      throw new Error('CMS_USERNAME or CMS_PASSWORD is not set in the environment variables.');
    }
    await page.getByRole('textbox', { name: 'Username' }).fill(process.env.CMS_USERNAME);
    await page.getByRole('textbox', { name: 'Password' }).fill(process.env.CMS_PASSWORD);
    console.log(`[${projectName}] Filled credentials.`);
    await page.getByRole('button', { name: 'Login' }).click();
    console.log(`[${projectName}] Clicked login button.`);

    // After login, expect to be redirected to a URL containing '/nav/home'
    // This is because your loginURL includes: redirecturl=%2Fnav%2Fhome%2F
    try {
      // Wait for the URL to change to something containing '/nav/home'
      // This confirms the login redirect has started and is going to the right area.
      // Using 'load' state as 'networkidle' can sometimes be too strict if there are background activities.
      await page.waitForURL(
        (url) => url.pathname.includes('/nav/home'),
        { timeout: 25000, waitUntil: 'load' } 
      );
      console.log(`[${projectName}] URL after login redirect contains '/nav/home'. Current URL: ${page.url()}`);

      // Now that we're on a page like ".../nav/home...",
      // if the current URL is not exactly the canonical baseURL, navigate to it.
      // This ensures storage state is saved for the exact baseURL.
      if (page.url() !== baseURL) {
        console.log(`[${projectName}] Current URL (${page.url()}) is not the exact target baseURL (${baseURL}). Navigating to ensure canonical URL.`);
        await page.goto(baseURL, { waitUntil: 'networkidle' });
        console.log(`[${projectName}] Successfully navigated to canonical baseURL: ${page.url()}`);
      }
    } catch (e) {
      const currentUrl = page.url();
      console.error(`[${projectName}] ERROR: Failed to reach a URL containing '/nav/home' (expected: ${baseURL}) after login. Current URL: ${currentUrl}. Error: ${e}`);
      // Attempt to save a screenshot for debugging
      try {
        await page.screenshot({ path: `screenshots/login_navigation_failure_${projectName}.png`, fullPage: true });
      } catch (screenshotError) {
        console.error(`[${projectName}] Failed to save screenshot: ${screenshotError}`);
      }
      throw new Error(`[${projectName}] Login navigation failed. Current URL: ${currentUrl}`);
    }

    // Log the final home page URL
    console.log(`[${projectName}] Final Page URL for saving state: ${page.url()}`);

    // Save the authentication state
    await context.storageState({ path: `auth-${projectName}.json` });

    // Close the browser
    await browser.close();
  }
}

export default globalSetup;
