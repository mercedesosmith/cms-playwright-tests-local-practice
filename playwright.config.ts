import { defineConfig, devices } from '@playwright/test';

//Practicing with PRs. I really missed working with this test suite I created. 

// Define environment-specific home page URLs for the CMS backend
const environments = {
  qa: 'https://rc.qa.simpleviewcms.com/nav/home',
  staging: 'https://rc.staging.simpleviewcms.com/nav/home',
  prod: 'https://rc.simpleviewcms.com/nav/home',
};

//Define environment-specific home page URLs for the CMS frontend.
const frontendEnvironments = {
  qa: 'https://rc-qa.simpleviewinc.com',
  staging: 'https://primary-rc.staging.simpleviewcms.com',
  prod: 'https://primary-rc.simpleviewcms.com',
};

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  // forbidOnly: !!process.env.CI,
  retries: 1,
  workers: 1, //process.env.CI ? 1 : undefined
  reporter: 'html',
  timeout: 180000, 
  use: {
    headless: false,
    launchOptions: {
      slowMo: 1000,
    },
  },
  globalSetup: './fixtures/global-setup.ts', // Add global setup file
  projects: [
    // QA Environment
    {
      name: 'chromium-qa',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: environments.qa, // Use home page as baseURL
        storageState: 'auth-chromium-qa.json', // Load saved authentication state
      },
    },
    {
      name: 'firefox-qa',
      use: {
        ...devices['Desktop Firefox'],
        baseURL: environments.qa,
        storageState: 'auth-firefox-qa.json',
      },
    },
    {
      name: 'webkit-qa',
      use: {
        ...devices['Desktop Safari'],
        baseURL: environments.qa,
        storageState: 'auth-webkit-qa.json',
      },
    },

    // Staging Environment
    {
      name: 'chromium-staging',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: environments.staging,
        storageState: 'auth-chromium-staging.json',
      },
    },
    {
      name: 'firefox-staging',
      use: {
        ...devices['Desktop Firefox'],
        baseURL: environments.staging,
        storageState: 'auth-firefox-staging.json',
      },
    },
    {
      name: 'webkit-staging',
      use: {
        ...devices['Desktop Safari'],
        baseURL: environments.staging,
        storageState: 'auth-webkit-staging.json',
      },
    },

    // Production Environment
    {
      name: 'chromium-prod',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: environments.prod,
        storageState: 'auth-chromium-prod.json',
      },
    },
    {
      name: 'firefox-prod',
      use: {
        ...devices['Desktop Firefox'],
        baseURL: environments.prod,
        storageState: 'auth-firefox-prod.json',
      },
    },
    {
      name: 'webkit-prod',
      use: {
        ...devices['Desktop Safari'],
        baseURL: environments.prod,
        storageState: 'auth-webkit-prod.json',
      },
    },
  ],
});
