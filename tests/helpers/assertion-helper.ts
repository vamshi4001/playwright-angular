import { expect, Locator, Page } from '@playwright/test';

/**
 * Assertion Helper
 * 
 * Provides reusable assertion methods for common testing scenarios.
 * Encapsulates common assertion patterns to make tests more readable.
 */
export class AssertionHelper {
  /**
   * Assert element is visible
   */
  static async assertVisible(locator: Locator, message?: string): Promise<void> {
    await expect(locator, message).toBeVisible();
  }

  /**
   * Assert element is hidden
   */
  static async assertHidden(locator: Locator, message?: string): Promise<void> {
    await expect(locator, message).toBeHidden();
  }

  /**
   * Assert element contains text
   */
  static async assertContainsText(locator: Locator, text: string, message?: string): Promise<void> {
    await expect(locator, message).toContainText(text);
  }

  /**
   * Assert page URL
   */
  static async assertURL(page: Page, url: string | RegExp, message?: string): Promise<void> {
    await expect(page, message).toHaveURL(url);
  }

  /**
   * Assert page title
   */
  static async assertTitle(page: Page, title: string | RegExp, message?: string): Promise<void> {
    await expect(page, message).toHaveTitle(title);
  }

  /**
   * Assert element count
   */
  static async assertCount(locator: Locator, count: number, message?: string): Promise<void> {
    await expect(locator, message).toHaveCount(count);
  }

  /**
   * Assert element is enabled
   */
  static async assertEnabled(locator: Locator, message?: string): Promise<void> {
    await expect(locator, message).toBeEnabled();
  }

  /**
   * Assert element is disabled
   */
  static async assertDisabled(locator: Locator, message?: string): Promise<void> {
    await expect(locator, message).toBeDisabled();
  }

  /**
   * Assert element has attribute
   */
  static async assertAttribute(
    locator: Locator,
    name: string,
    value: string | RegExp,
    message?: string
  ): Promise<void> {
    await expect(locator, message).toHaveAttribute(name, value);
  }

  /**
   * Assert element has CSS class
   */
  static async assertHasClass(locator: Locator, className: string, message?: string): Promise<void> {
    await expect(locator, message).toHaveClass(new RegExp(className));
  }
}

