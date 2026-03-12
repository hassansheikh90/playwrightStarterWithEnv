import { test, expect } from '@playwright/test';

const todoMvcPath = '/todomvc/#/';

test.describe('Smoke checks', () => {
  test('@smoke loads the configured base URL and shows the TodoMVC input', async ({ page }) => {
    await page.goto(todoMvcPath);

    await expect(page).toHaveURL(/todomvc/);
    await expect(page.getByPlaceholder('What needs to be done?')).toBeVisible();
  });
});
