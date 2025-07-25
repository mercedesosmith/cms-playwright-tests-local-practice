import { test as baseTest, expect as baseExpect, Page } from '@playwright/test';

// 1. Define a type for your fixtures
type MyFixtures = {
  baseURL: string;
};

const environments = {
  qa: 'https://rc.qa.simpleviewcms.com/nav/home',
  staging: 'https://rc.staging.simpleviewcms.com/nav/home',
  prod: 'https://rc.simpleviewcms.com/nav/home',
};

const frontendEnvironments = {
  qa: 'https://rc-qa.simpleviewinc.com',
  staging: 'https://primary-rc.staging.simpleviewcms.com',
  prod: 'https://primary-rc.simpleviewcms.com',
};

// 2. Pass your fixture type to baseTest.extend
export const test = baseTest.extend<MyFixtures>({
  baseURL: async ({}, use, testInfo) => {
    const isFrontendTest = testInfo.file.includes('web-external');
    const projectName = testInfo.project.name;

    // Debugging: Log the project name and test file
    console.log('Project Name:', projectName);
    console.log('Test File:', testInfo.file);

    // Determine the environment based on the project name
    const env = projectName.includes('qa')
      ? 'qa'
      : projectName.includes('staging')
      ? 'staging'
      : 'prod';

    // Debugging: Log the selected environment
    console.log('Selected Environment:', env);

    const baseURL = isFrontendTest
      ? frontendEnvironments[env]
      : environments[env];

    // Ensure baseURL is always a string at runtime and for TypeScript
    if (typeof baseURL !== 'string') {
      throw new Error(`BaseURL is not defined for env: ${env}`);
    }

    await use(baseURL);
  },
});

export const expect = baseExpect;
