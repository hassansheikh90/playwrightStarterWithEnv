import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';

export type TestEnvironmentName = 'dev' | 'staging' | 'prod';

export type TestEnvironment = {
  name: TestEnvironmentName;
  baseUrl: string;
  apiBaseUrl: string;
  secondaryBaseUrl: string;
};

const supportedEnvironments: TestEnvironmentName[] = ['dev', 'staging', 'prod'];

function isTestEnvironmentName(value: string): value is TestEnvironmentName {
  return supportedEnvironments.includes(value as TestEnvironmentName);
}

export function loadEnvironment(): TestEnvironment {
  const requestedEnvironment = process.env.TEST_ENV ?? 'dev';

  if (!isTestEnvironmentName(requestedEnvironment)) {
    throw new Error(
      `Unsupported TEST_ENV "${requestedEnvironment}". Use one of: ${supportedEnvironments.join(', ')}.`
    );
  }

  const envFilePath = path.resolve(__dirname, `../.env.${requestedEnvironment}`);

  if (!fs.existsSync(envFilePath)) {
    throw new Error(`Environment file not found: ${envFilePath}`);
  }

  dotenv.config({ path: envFilePath, override: true });

  const baseUrl = process.env.BASE_URL;
  const apiBaseUrl = process.env.API_BASE_URL;
  const secondaryBaseUrl = process.env.SECONDARY_BASE_URL;

  if (!baseUrl || !apiBaseUrl || !secondaryBaseUrl) {
    throw new Error(
      `Missing BASE_URL, API_BASE_URL or SECONDARY_BASE_URL in ${path.basename(envFilePath)}.`
    );
  }

  process.env.TEST_ENV = requestedEnvironment;

  return {
    name: requestedEnvironment,
    baseUrl,
    apiBaseUrl,
    secondaryBaseUrl
  };
}
