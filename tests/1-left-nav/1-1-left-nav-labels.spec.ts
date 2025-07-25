// This test file is designed to verify various elements on the home page after logging in.
import { test, expect } from '../../fixtures/custom-test';
import { navigateHome } from '../../helpers/common-helpers';

test('Verify specific top nav items are visible',
  {
      tag: '@smoke'
  },
  async ({ page, baseURL }) => {
  
  // Use function in common-helpers.ts to navigate home
  await navigateHome(page, baseURL);

  // Verify the Simpleview logo is present at top-left corner
  await expect(page.locator('css=.logo')).toBeVisible();

  // Verify the text "RC - Dev Beta" is present on the top nav
  await expect(page.locator('css=.clientArea span')).toHaveText(/RC - (Dev Beta|Auto)/);
});

test('Verify all top-level left nav options are visible',
  {
      tag: '@smoke'
  },
  async ({ page, baseURL }) => {

  // Use function in common-helpers.ts to navigate home
  await navigateHome(page, baseURL);

  // Verify the Home icon is present in the left nav
  await expect(page.locator('css=.fa-home')).toBeVisible();

  // Verify the sitemap icon is present in the left nav
  await expect(page.locator('css=.fa-sitemap')).toBeVisible();

  // Verify the Assets label is present in the left nav
  await expect(page.locator('css=.item:nth-child(3) > .primaryLabel')).toBeVisible();

  // Verify the Modules icon is present in the left nav
  await expect(page.locator('css=.fa-puzzle-piece')).toBeVisible();

  // Verify the DAM icon is present in the left nav
  await expect(page.locator('css=.material-symbols-outlined')).toBeVisible();

  // Verify Settings icon is present in the left nav
  await expect(page.locator('css=.fa-wrench')).toBeVisible();
});

test('Verify specific dashboard items are visible',
  {
      tag: '@smoke'
  },
  async ({ page, baseURL }) => {

  // Use function in common-helpers.ts to navigate home
  await navigateHome(page, baseURL);

  // Verify the text "Tasks" H3 text is present on Dashboard
  await expect(page.locator('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3')).toHaveText('Tasks');

  // Verify the "At A Glance" H3 text is present on the Dashboard
  await expect(page.locator('css=.cards-container h3')).toBeVisible();

  // Verify the "Action Items" H3 text is present on the Dashboard
  await expect(page.locator('css=.actionItems h3')).toBeVisible();

  // Verify the "Stats" H3 text is present on the Dashboard
  await expect(page.locator('css=.visitors h3')).toBeVisible();

  // Verify the "Top Pages" H3 text is present on the Dashboard
  await expect(page.locator('css=.topPages h3')).toBeVisible();
});

