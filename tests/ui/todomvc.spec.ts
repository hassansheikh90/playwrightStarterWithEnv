import { test, expect } from '@playwright/test';

const todoMvcPath = '/todomvc/#/';

test.describe('TodoMVC examples', () => {
  test('creates, completes and filters todos', async ({ page }) => {
    await page.goto(todoMvcPath);

    const newTodo = page.getByPlaceholder('What needs to be done?');
    await newTodo.fill('Learn Playwright environments');
    await newTodo.press('Enter');
    await newTodo.fill('Cover core browser capabilities');
    await newTodo.press('Enter');

    const todoItems = page.locator('.todo-list li');
    await expect(todoItems).toHaveCount(2);

    await todoItems.nth(0).getByRole('checkbox').check();
    await page.getByRole('link', { name: 'Active' }).click();

    await expect(todoItems).toHaveCount(1);
    await expect(todoItems.first()).toContainText('Cover core browser capabilities');

    await page.getByRole('link', { name: 'Completed' }).click();
    await expect(todoItems).toHaveCount(1);
    await expect(todoItems.first()).toContainText('Learn Playwright environments');
  });

  test('persists data in local storage across reloads', async ({ page }) => {
    await page.goto(todoMvcPath);

    const newTodo = page.getByPlaceholder('What needs to be done?');
    await newTodo.fill('Persist through refresh');
    await newTodo.press('Enter');

    await page.reload();

    await expect(page.locator('.todo-list li')).toContainText(['Persist through refresh']);
  });
});
