import { Page, Locator } from '@playwright/test';
import { WaitHelper } from '../helpers/wait-helper';

/**
 * Base Page Object
 * 
 * All page objects should extend this base class.
 * It provides common functionality used across all pages.
 * 
 * Page Object Model (POM) is a design pattern that:
 * - Separates test logic from page structure
 * - Makes tests more maintainable
 * - Reduces code duplication
 */
export abstract class BasePage {
  protected page: Page;
  protected baseUrl: string;

  constructor(page: Page, baseUrl: string = process.env.BASE_URL || 'http://localhost:4200') {
    this.page = page;
    this.baseUrl = baseUrl;
  }

  /**
   * Navigate to a specific path
   */
  async navigate(path: string = ''): Promise<void> {
    const url = path.startsWith('http') ? path : `${this.baseUrl}${path}`;
    await this.page.goto(url);
    await this.waitForPageToLoad();
  }

  /**
   * Wait for the page to load completely
   */
  async waitForPageToLoad(): Promise<void> {
    await WaitHelper.waitForPageLoad(this.page);
  }

  /**
   * Wait for Angular to stabilize
   */
  async waitForAngular(): Promise<void> {
    await WaitHelper.waitForAngular(this.page);
  }

  /**
   * Get page title
   */
  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Get current URL
   */
  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  /**
   * Take a screenshot
   */
  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({ path: `test-results/screenshots/${name}.png`, fullPage: true });
  }

  /**
   * Click on an element with wait
   */
  async clickElement(locator: Locator): Promise<void> {
    await WaitHelper.waitForElementReady(locator);
    await locator.click();
  }

  /**
   * Fill input field with wait
   */
  async fillInput(locator: Locator, text: string): Promise<void> {
    await WaitHelper.waitForElementReady(locator);
    await locator.fill(text);
  }

  /**
   * Get text from element
   */
  async getText(locator: Locator): Promise<string> {
    await WaitHelper.waitForElementReady(locator);
    return await locator.textContent() || '';
  }

  /**
   * Check if element is visible
   */
  async isVisible(locator: Locator): Promise<boolean> {
    try {
      await locator.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Wait for element to disappear
   */
  async waitForElementToDisappear(locator: Locator): Promise<void> {
    await locator.waitFor({ state: 'hidden' });
  }

  /**
   * Reload the page
   */
  async reload(): Promise<void> {
    await this.page.reload();
    await this.waitForPageToLoad();
  }
}

