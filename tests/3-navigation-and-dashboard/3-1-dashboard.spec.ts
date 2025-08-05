// This test file is designed to verify various elements on the home page after logging in.
import { test, expect } from '../../fixtures/custom-test';
import { navigateHome } from '../../helpers/common-helpers';

test('Verify header, left nav, and dashboard items are visible',
  {
      tag: '@smoke'
  },
  async ({ page, baseURL }) => {
  
  // Navigate to Dashboard
  await navigateHome(page, baseURL);

  // Verify header elements
  await expect(page.locator('css=.logo')).toBeVisible();
  await expect(page.locator('css=.clientArea span')).toHaveText(/RC - (Dev Beta|Auto)/);

  // Verify navigation icons and labels
  await expect(page.locator('css=.fa-home')).toBeVisible();
  await expect(page.locator('css=.fa-sitemap')).toBeVisible();
  await expect(page.locator('css=.item:nth-child(3) > .primaryLabel')).toBeVisible();
  await expect(page.locator('css=.fa-puzzle-piece')).toBeVisible();
  await expect(page.locator('css=.material-symbols-outlined')).toBeVisible();
  await expect(page.locator('css=.fa-wrench')).toBeVisible();

  // Verify Dashboard section headers
  await expect(page.locator('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3')).toHaveText('Tasks');
  await expect(page.locator('css=.cards-container h3')).toBeVisible();
  await expect(page.locator('css=.actionItems h3')).toBeVisible();
  await expect(page.locator('css=.visitors h3')).toBeVisible();
  await expect(page.locator('css=.topPages h3')).toBeVisible();
});

