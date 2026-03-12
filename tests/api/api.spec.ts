import { test, expect } from '@playwright/test';

const apiBaseUrl = process.env.API_BASE_URL ?? 'https://jsonplaceholder.typicode.com';

test.describe('API examples', () => {
  test('reads data from a public API with the request fixture', async ({ request }) => {
    const response = await request.get(`${apiBaseUrl}/posts/1`);

    expect(response.ok()).toBeTruthy();

    const body = await response.json();
    expect(body).toMatchObject({
      id: 1,
      userId: 1
    });
  });

  test('creates a resource with a POST request', async ({ request }) => {
    const response = await request.post(`${apiBaseUrl}/posts`, {
      data: {
        title: 'Playwright starter',
        body: 'Example API test payload',
        userId: 42
      }
    });

    expect(response.status()).toBe(201);

    const body = await response.json();
    expect(body).toMatchObject({
      title: 'Playwright starter',
      userId: 42
    });
  });
});
