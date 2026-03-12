import { test, expect } from '@playwright/test';

const secondaryBaseUrl = process.env.SECONDARY_BASE_URL ?? 'https://the-internet.herokuapp.com';

test.describe('Frames and new pages', () => {
  test('interacts with content inside an iframe', async ({ page }) => {
    await page.goto(`${secondaryBaseUrl}/iframe`);

    const editorFrame = page.frameLocator('#mce_0_ifr');
    const editorBody = editorFrame.locator('#tinymce');
    const updatedText = 'Playwright can drive iframe content too.';

    await editorBody.evaluate((element, value) => {
      element.textContent = value;
      element.dispatchEvent(new Event('input', { bubbles: true }));
    }, updatedText);

    await expect(editorBody).toContainText(updatedText);
  });

  test('handles a newly opened tab', async ({ page, context }) => {
    await page.goto(`${secondaryBaseUrl}/windows`);

    const pagePromise = context.waitForEvent('page');
    await page.getByRole('link', { name: 'Click Here' }).click();

    const newPage = await pagePromise;
    await newPage.waitForLoadState();

    await expect(newPage.locator('h3')).toHaveText('New Window');
  });
});
