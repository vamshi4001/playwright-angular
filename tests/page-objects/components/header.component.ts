import { Page, Locator } from '@playwright/test';

/**
 * Header Component
 * 
 * Represents a reusable header component.
 * Components are smaller, reusable pieces that appear across multiple pages.
 */
export class HeaderComponent {
  private page: Page;
  
  // Locators
  private readonly header: Locator;
  private readonly logo: Locator;
  private readonly searchInput: Locator;
  private readonly userMenu: Locator;
  private readonly notificationIcon: Locator;

  constructor(page: Page) {
    this.page = page;
    
    // Initialize locators
    // NOTE: Update these selectors based on your actual Angular application
    this.header = page.locator('header, .header, app-header');
    this.logo = page.locator('.logo, .brand');
    this.searchInput = page.locator('input[type="search"], .search-input');
    this.userMenu = page.locator('.user-menu, .user-dropdown');
    this.notificationIcon = page.locator('.notification-icon, .notifications');
  }

  /**
   * Click on logo
   */
  async clickLogo(): Promise<void> {
    await this.logo.click();
  }

  /**
   * Search for text
   */
  async search(text: string): Promise<void> {
    await this.searchInput.fill(text);
    await this.searchInput.press('Enter');
  }

  /**
   * Open user menu
   */
  async openUserMenu(): Promise<void> {
    await this.userMenu.click();
  }

  /**
   * Click notification icon
   */
  async clickNotifications(): Promise<void> {
    await this.notificationIcon.click();
  }

  /**
   * Check if header is visible
   */
  async isVisible(): Promise<boolean> {
    return await this.header.isVisible();
  }

  /**
   * Get notification count
   */
  async getNotificationCount(): Promise<string> {
    const badge = this.page.locator('.notification-badge, .badge');
    return await badge.textContent() || '0';
  }
}

