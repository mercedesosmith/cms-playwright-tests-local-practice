import { test, expect } from '../../fixtures/custom-test';

test('Adds text box widget to pageBuilder',
  {
      tag: '@smoke'
  }, async ({ page, baseURL }) => {
  
  // Increase timeout to 180 seconds
  test.setTimeout(180000); 

  // Navigate directly to the home page using the baseURL
  await page.goto(baseURL, { waitUntil: 'networkidle' });

  // Wait for the home page to load and the "Tasks" heading to be visible
  await page.waitForSelector('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3', { state: 'visible' });

  // Verify the "Tasks" text is present
  await expect(page.locator('xpath=//div[@id="sv-cms-dashboard"]/div/div/div/div/div/h3')).toHaveText('Tasks');

  // Click the Sitemap icon
  await page.getByRole('button', { name: ' sitemap' }).click();

  // Wait for the "Primary" button to be visible before clicking it
  await page.getByRole('button', { name: 'Primary ' }).waitFor({ state: 'visible' });
  await page.getByRole('button', { name: 'Primary ' }).click();

  // Wait for the "Main Navigation" link to be visible before clicking it
  await page.getByRole('link', { name: 'Main Navigation' }).waitFor({ state: 'visible'});
  await page.getByRole('link', { name: 'Main Navigation' }).click();

  // Verify the text "Primary: Main Navigation Navigation Section" is present
  await expect(page.locator('xpath=//h1[contains(.,\'Primary: Main Navigation Navigation Section\')]')).toHaveText('Primary: Main Navigation Navigation Section');

  // Verify the text "QA Automation Test - Do not move" is present
  await expect(page.locator('xpath=//tr[13]/td[2]/div')).toHaveText('QA Automation Test - Do not move');

  // Click on a specific element in the table
  await page.locator('xpath=//tr[13]/td/div/div/div/a[@title="Edit Content"]').click();

  // Switch to the first iframe
  const frame1 = page.frameLocator('iframe[name="previewFrame"]');
  await frame1.locator('body').waitFor();

  // Verify the element "CGQA Automation Text Box" is not present
  await expect(frame1.locator('xpath=//p[contains(.,\'CGQA Automation Text Box\')]')).not.toBeVisible();

  // Click on a specific element
  await page.locator('div:nth-child(3) > .columns > .allowContent > .addArea > .addButton').first().click();

  // Click the "Add Widget" button
  await page.locator('xpath=(//a[contains(text(),"Add Widget")])[3]').click();

  // Click on a specific widget
  await page.locator('xpath=//tr[21]/td/div/span').click();

  // Click the "Add" button for the widget
  await page.locator('xpath=//tr[21]/td/div[2]/table/tbody/tr/td/div/div/div/button').click();

  // Verify the text "Widget: Text Box" is present
  await expect(page.locator('xpath=//h1[contains(.,\'Widget: Text Box\')]')).toHaveText('Widget: Text Box');

  // Switch to the second iframe to edit the text box content
  const frame2 = page.frameLocator('#cke_1_contents > iframe');
  await frame2.locator('body').waitFor();

  // Click inside the HTML body
  await frame2.locator('xpath=//html').click();

  // Edit the content of the text box
  await frame2.locator('xpath=//body').fill('CGQA Automation Text Box');

  // Click the save button
  await page.locator('button:has-text("Save Changes"):visible').click();

  // Verify the text "CGQA Automation Text Box" is present
  await expect(frame1.locator('xpath=//p[contains(.,\'CGQA Automation Text Box\')]')).toHaveText('CGQA Automation Text Box');

  // Click the gear icon
  await page.locator('.contentArea > .item > .bar > .gearArea').first().click();

  // Click the "Remove" link
  await page.getByRole('link', { name: 'Remove' }).click();

  // Confirm the removal
  await page.getByRole('button', { name: 'Yes, I want to remove' }).click();

  // Verify the element "CGQA Automation Text Box" is not present
  await expect(frame1.locator('xpath=//p[contains(.,\'CGQA Automation Text Box\')]')).not.toBeVisible();

  // Click the "Save Draft" button
  await page.locator('button[data-name="save"]').click();

  // Click the home icon
  await page.locator('css=.fa-home').click();
});
