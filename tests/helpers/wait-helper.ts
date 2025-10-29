import { Page, Locator } from '@playwright/test';

/**
 * Wait Helper
 * 
 * Provides utility methods for various wait operations in tests.
 * These helpers make your tests more reliable by handling timing issues.
 */
export class WaitHelper {
  /**
   * Wait for Angular to finish loading and stabilize
   * This is crucial for Angular applications as they need time to bootstrap
   */
  static async waitForAngular(page: Page): Promise<void> {
    // Wait for Angular to be defined
    await page.waitForFunction(() => {
      return (window as any).getAllAngularTestabilities !== undefined;
    });
    
    // Wait for Angular to stabilize (no pending tasks)
    await page.waitForFunction(() => {
      const testabilities = (window as any).getAllAngularTestabilities();
      if (!testabilities || testabilities.length === 0) {
        return true;
      }
      return testabilities.every((testability: any) => {
        return testability.isStable();
      });
    }, { timeout: 10000 });
  }

  /**
   * Wait for an element to be visible and enabled
   */
  static async waitForElementReady(locator: Locator): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    await locator.waitFor({ state: 'attached' });
  }

  /**
   * Wait for network to be idle (no pending requests)
   */
  static async waitForNetworkIdle(page: Page): Promise<void> {
    await page.waitForLoadState('networkidle');
  }

  /**
   * Wait for page to be fully loaded
   */
  static async waitForPageLoad(page: Page): Promise<void> {
    await page.waitForLoadState('domcontentloaded');
    await page.waitForLoadState('load');
  }

  /**
   * Custom wait with exponential backoff
   */
  static async waitWithBackoff(
    condition: () => Promise<boolean>,
    maxAttempts: number = 5,
    initialDelay: number = 1000
  ): Promise<void> {
    let delay = initialDelay;
    for (let i = 0; i < maxAttempts; i++) {
      if (await condition()) {
        return;
      }
      await new Promise(resolve => setTimeout(resolve, delay));
      delay *= 2; // Exponential backoff
    }
    throw new Error('Wait condition not met after maximum attempts');
  }
}

