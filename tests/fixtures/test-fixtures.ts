import { test as base, Page } from '@playwright/test';
import { LoginPage } from '../page-objects/pages/login.page';
import { HomePage } from '../page-objects/pages/home.page';
import { Config } from '../helpers/config';

/**
 * Custom Test Fixtures
 * 
 * Fixtures provide a way to set up and tear down test dependencies.
 * They help create reusable test contexts and page objects.
 * 
 * Learn more: https://playwright.dev/docs/test-fixtures
 */

type CustomFixtures = {
  loginPage: LoginPage;
  homePage: HomePage;
  authenticatedPage: Page;
};

/**
 * Extended test with custom fixtures
 * Use this instead of the base 'test' import for tests that need page objects
 */
export const test = base.extend<CustomFixtures>({
  // Login Page fixture
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  // Home Page fixture
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },

  // Authenticated Page fixture - automatically logs in before test
  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    
    // Navigate to login page
    await loginPage.navigate();
    
    // Login with test credentials
    await loginPage.login(Config.TEST_USER.email, Config.TEST_USER.password);
    
    // Wait for navigation to complete
    await page.waitForURL('**/home', { timeout: 10000 });
    
    // Provide the authenticated page to the test
    await use(page);
    
    // Cleanup: logout after test (if needed)
    // await loginPage.logout();
  },
});

export { expect } from '@playwright/test';

