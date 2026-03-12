import path from 'node:path';
import { test, expect } from '@playwright/test';

const secondaryBaseUrl = process.env.SECONDARY_BASE_URL ?? 'https://the-internet.herokuapp.com';

test.describe('File operations', () => {
  test('uploads a file to the demo site', async ({ page }) => {
    const uploadFilePath = path.resolve(__dirname, '../fixtures/sample-upload.txt');

    await page.goto(`${secondaryBaseUrl}/upload`);
    await page.locator('#file-upload').setInputFiles(uploadFilePath);
    await page.getByRole('button', { name: 'Upload' }).click();

    await expect(page.locator('#uploaded-files')).toHaveText('sample-upload.txt');
  });

  test('downloads a file and asserts the download metadata', async ({ page }) => {
    await page.goto(`${secondaryBaseUrl}/download`);

    const firstDownload = page.locator('.example a').first();
    const downloadPromise = page.waitForEvent('download');

    await firstDownload.click();

    const download = await downloadPromise;
    expect(download.suggestedFilename()).not.toHaveLength(0);
  });
});
