import { test, expect } from '@playwright/test';

/**
 * Basic Example Tests
 * 
 * This file contains simple example tests to demonstrate Playwright basics.
 * Perfect for beginners coming from Selenium or learning Playwright.
 * 
 * Key Concepts:
 * - test.describe: Groups related tests (like TestNG @Test or JUnit @Test)
 * - test: Individual test case (like @Test method in TestNG)
 * - expect: Assertions (like Assert in Selenium/TestNG)
 * - page: Browser page object (like WebDriver in Selenium)
 * - locator: Element finder (like findElement in Selenium)
 */

test.describe('Basic Playwright Examples', () => {
  
  /**
   * Example 1: Basic Navigation and Title Verification
   * Similar to: driver.get() and driver.getTitle() in Selenium
   */
  test('should navigate to a page and verify title', async ({ page }) => {
    // Navigate to a URL (like driver.get() in Selenium)
    await page.goto('https://playwright.dev');
    
    // Verify page title (like driver.getTitle() in Selenium)
    await expect(page).toHaveTitle(/Playwright/);
  });

  /**
   * Example 2: Click on Element
   * Similar to: driver.findElement(By.id()).click() in Selenium
   */
  test('should click on a link', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Find and click element (like findElement().click() in Selenium)
    await page.getByRole('link', { name: 'Get started' }).click();
    
    // Wait for navigation
    await page.waitForURL('**/intro');
    
    // Verify URL
    await expect(page).toHaveURL(/.*intro/);
  });

  /**
   * Example 3: Fill Form Fields
   * Similar to: driver.findElement(By.id()).sendKeys() in Selenium
   */
  test('should fill input fields', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Find search input and type (like sendKeys() in Selenium)
    const searchButton = page.getByRole('button', { name: 'Search' });
    
    if (await searchButton.isVisible()) {
      await searchButton.click();
      
      // Fill input (like sendKeys() in Selenium)
      const searchInput = page.getByPlaceholder('Search docs');
      await searchInput.fill('testing');
    }
  });

  /**
   * Example 4: Working with Multiple Elements
   * Similar to: driver.findElements() in Selenium
   */
  test('should work with multiple elements', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Find all links (like findElements() in Selenium)
    const links = page.locator('a');
    
    // Get count (like list.size() in Selenium)
    const count = await links.count();
    
    // Assert count is greater than 0
    expect(count).toBeGreaterThan(0);
  });

  /**
   * Example 5: Waiting for Elements
   * Similar to: WebDriverWait in Selenium
   */
  test('should wait for elements', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Wait for element to be visible (like WebDriverWait in Selenium)
    const heading = page.locator('h1').first();
    await heading.waitFor({ state: 'visible' });
    
    // Verify element text
    await expect(heading).toBeVisible();
  });

  /**
   * Example 6: Taking Screenshots
   * Similar to: TakesScreenshot in Selenium
   */
  test('should take screenshot', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Take screenshot (like TakesScreenshot in Selenium)
    await page.screenshot({ path: 'test-results/screenshots/example.png' });
  });

  /**
   * Example 7: JavaScript Execution
   * Similar to: JavascriptExecutor in Selenium
   */
  test('should execute JavaScript', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Execute JavaScript (like JavascriptExecutor in Selenium)
    const title = await page.evaluate(() => document.title);
    
    expect(title).toBeTruthy();
  });

  /**
   * Example 8: Handling Dropdowns
   * Similar to: Select class in Selenium
   */
  test('should handle dropdowns', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // Select from dropdown (like Select class in Selenium)
    // const dropdown = page.locator('select#myDropdown');
    // await dropdown.selectOption('value1');
  });
});

/**
 * Different Types of Locators in Playwright
 * (Comparison with Selenium locators)
 */
test.describe('Locator Examples', () => {
  
  test('different locator strategies', async ({ page }) => {
    await page.goto('https://playwright.dev');
    
    // By Role (Playwright's recommended approach)
    // More accessible and resilient than XPath
    const linkByRole = page.getByRole('link', { name: 'Get started' });
    
    // By Text (similar to linkText in Selenium)
    const linkByText = page.getByText('Get started');
    
    // By CSS Selector (same as CSS in Selenium)
    const byCss = page.locator('.navbar a');
    
    // By XPath (same as XPath in Selenium)
    const byXPath = page.locator('xpath=//a[contains(text(), "Get started")]');
    
    // By Test ID (similar to custom attributes in Selenium)
    const byTestId = page.getByTestId('my-test-id');
    
    // By Placeholder (for input fields)
    const byPlaceholder = page.getByPlaceholder('Search');
  });
});

