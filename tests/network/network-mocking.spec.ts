import { test, expect } from '@playwright/test';

test.describe('Network mocking', () => {
  test('overrides live content with a mocked response', async ({ page }) => {
    await page.route('https://example.com/', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'text/html; charset=UTF-8',
        body: `
          <!DOCTYPE html>
          <html lang="en">
            <head>
              <meta charset="UTF-8" />
              <title>Mocked Example Domain</title>
            </head>
            <body>
              <main>
                <h1>Mocked Example Domain</h1>
                <p>Served entirely from Playwright route mocking.</p>
              </main>
            </body>
          </html>
        `
      });
    });

    await page.goto('https://example.com/');

    await expect(page.getByRole('heading', { name: 'Mocked Example Domain' })).toBeVisible();
  });
});
