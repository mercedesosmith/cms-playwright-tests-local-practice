import { test, expect, Page } from '@playwright/test';

// Helper function to login with a specified user
async function loginWithUser(
  page: Page,
  baseURL: string,
  username: string,
  password: string
) {
  // Build the login URL based on the environment
  const baseDomain = new URL(baseURL).origin;
  const loginURL = `${baseDomain}/plugins/cms/login/?redirecturl=%2Fnav%2Fhome%2F`;

  await page.goto(loginURL, { waitUntil: 'networkidle' });

  // Fill in login credentials and submit
  await page.getByRole('textbox', { name: 'Username' }).fill(username);
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page.getByRole('button', { name: 'Login' }).click();

  // Wait for redirect to the home page after login
  await page.waitForURL((url: URL) => url.toString().includes('/nav/home'), { timeout: 25000, waitUntil: 'load' });
}

// Helper function to logout the current user
async function logout(page: Page) {
  // Click the logout link and wait for redirect to login page
  await page.getByRole('link', { name: '(Logout)' }).click();
  await page.waitForURL((url: URL) => url.toString().includes('/plugins/cms/login/?redirecturl=%2Fnav%2Fhome%2F'));
}

// Ensure this test runs serially and does not conflict with parallel tests
test.describe.serial('Settings Users Test', () => {
  test('User test which creates a role and applies it to the user',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {
    // Extend timeout for this test to 3 minutes
    test.setTimeout(180000);

    // ----------- ADMIN USER: Create a new Automation role -----------
    if (!baseURL) {
      throw new Error('baseURL is undefined');
    }
    await page.goto(baseURL, { waitUntil: 'networkidle' });

    // Navigate to Manage Roles and start creating a new role
    await page.getByRole('button', { name: ' settings' }).click();
    await page.getByRole('button', { name: 'Users ' }).click();
    await page.getByRole('link', { name: 'Manage Roles' }).click();
    await page.getByRole('link', { name: 'Create New' }).click();

    // Generate a unique role name and fill out the form
    const timestamp = new Date().toLocaleString('en-US', { hour12: true });
    const roleName = `Automation ${timestamp}`;

    await page.locator('input[name="rolename"]').click();
    await page.locator('input[name="rolename"]').fill(roleName);
    await page.locator('div').filter({ hasText: /^AdminCheck All$/ }).getByRole('button').click();
    await page.getByRole('button', { name: 'Save Changes' }).click();

    // ----------- ADMIN USER: Assign Automation role to a test user -----------
    await page.getByRole('button', { name: ' settings' }).click();
    await page.getByRole('button', { name: 'Users ' }).click();
    await page.getByRole('link', { name: 'Manage Users' }).click();

    // Sync users if no users exist yet
    if (await page.locator('body').getByText('There have been no items created yet.').isVisible()) {
      await page.getByRole('link', { name: 'Sync Users' }).click();
      // Wait for sync to complete
      await expect(page.locator('body').getByText('There have been no items created yet.')).toBeHidden();
    }

    // Filter for the test user and assign the new Automation role
    await page.locator('form').filter({ hasText: 'Keyword Active All Yes No' }).getByRole('textbox').click();
    await page.locator('form').filter({ hasText: 'Keyword Active All Yes No' }).getByRole('textbox').fill('svtestuser94');
    await page.getByRole('button', { name: 'Filter' }).click();

    // Edit the user and assign the Automation role
    await page.locator('tr', { has: page.getByText(`svtestuser94@gmail.com`, { exact: true }) }).getByRole('link', { name: '' }).click();
    await page.getByRole('combobox').selectOption({ label: roleName });
    await page.getByRole('button', { name: 'Save Changes' }).click();
    await expect(page.getByRole('cell', { name: 'Automation' }).locator('div')).toBeVisible();

    // ----------- ADMIN USER: Logout -----------
    await logout(page);

    // ----------- NON-ADMIN USER: Login and verify permissions -----------
    await loginWithUser(page, baseURL, process.env.NON_SV_USERNAME as string, process.env.NON_SV_PASSWORD as string);

    // Check that non-admin user sees only allowed navigation options
    await expect(page.getByRole('button', { name: ' home' })).toBeVisible();
    await expect(page.getByRole('button', { name: ' sitemap' })).not.toBeVisible();
    await expect(page.getByRole('button', { name: ' assets' })).not.toBeVisible();
    await expect(page.getByRole('button', { name: ' modules' })).not.toBeVisible();
    await expect(page.getByRole('button', { name: 'perm_media dam' })).toBeVisible();
    await expect(page.getByRole('button', { name: ' settings' })).toBeVisible();

    // ----------- NON-ADMIN USER: Logout -----------
    await logout(page);

    // ----------- ADMIN USER: Login and clean up Automation role -----------
    await loginWithUser(page, baseURL, process.env.CMS_USERNAME as string, process.env.CMS_PASSWORD as string);

    // Navigate to Manage Roles and filter for the Automation role
    await page.getByRole('button', { name: ' settings' }).click();
    await page.getByRole('button', { name: 'Users ' }).click();
    await page.getByRole('link', { name: 'Manage Roles' }).click();
    await page.getByRole('textbox').click();
    await page.getByRole('textbox').fill('Automation');
    await page.getByRole('button', { name: 'Filter' }).click();

    // Confirm the Automation role exists and delete it
    await expect(page.getByText(roleName)).toBeVisible();
    await page.locator('tr', { has: page.getByText(roleName, { exact: true }) }).getByRole('link', { name: '' }).click();
    await page.getByRole('button', { name: 'OK' }).click();
  });
});