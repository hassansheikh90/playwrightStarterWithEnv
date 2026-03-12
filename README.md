# Playwright Environment Starter

A small Playwright project that shows how to:

- switch between environments with `TEST_ENV`
- keep `baseURL` and API endpoints in `.env` files
- run the same suite across Chromium, Firefox, and WebKit
- cover UI, API, file upload/download, iframe, multi-tab, and network mocking examples

## Project structure

```text
playwright-environment-starter
├── .env.dev
├── .env.prod
├── .env.staging
├── config/
├── tests/
│   ├── api/
│   ├── fixtures/
│   ├── network/
│   └── ui/
└── playwright.config.ts
```

## Install

```bash
npm install
npm run install:browsers
```

## Run tests

Default environment:

```bash
npm test
```

Switch environments:

```bash
npm run test:dev
npm run test:staging
npm run test:prod
```

Run a subset or a single browser:

```bash
npm run test:smoke
npm run test:chromium
npm run test:headed
```

Open the HTML report:

```bash
npm run report
```

## Environment switching

The environment loader reads `TEST_ENV` and then loads the matching file:

- `.env.dev`
- `.env.staging`
- `.env.prod`

Update these values to point to your own applications when you are ready:

```env
BASE_URL=https://your-app.example.com
API_BASE_URL=https://your-api.example.com
SECONDARY_BASE_URL=https://your-demo-or-shared-test-site.example.com
```

## Example coverage

- `tests/ui/smoke.spec.ts`: simple base URL health check
- `tests/ui/todomvc.spec.ts`: locators, assertions, filters, and local storage
- `tests/ui/file-operations.spec.ts`: upload and download flows
- `tests/ui/frames-and-windows.spec.ts`: iframe and multi-tab handling
- `tests/api/api.spec.ts`: API tests with the Playwright request fixture
- `tests/network/network-mocking.spec.ts`: intercepting and modifying live responses

## Notes

The sample environment files all point to public demo sites so the project runs out of the box after installation. They are intentionally simple so you can swap them for real dev, staging, and production URLs later.
