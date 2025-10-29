import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

/**
 * Home Page Object
 * 
 * Represents the home/dashboard page of the application.
 * Contains all locators and methods for the home page.
 */
export class HomePage extends BasePage {
  // Locators
  private readonly welcomeMessage: Locator;
  private readonly logoutButton: Locator;
  private readonly userProfile: Locator;
  private readonly navigationMenu: Locator;

  constructor(page: Page) {
    super(page);
    
    // Initialize locators
    // NOTE: Update these selectors based on your actual Angular application
    this.welcomeMessage = page.locator('h1, .welcome-message');
    this.logoutButton = page.locator('button:has-text("Logout"), a:has-text("Logout")');
    this.userProfile = page.locator('.user-profile, .profile-icon');
    this.navigationMenu = page.locator('nav, .navigation, .navbar');
  }

  /**
   * Navigate to home page
   */
  async navigate(): Promise<void> {
    await super.navigate('/home');
  }

  /**
   * Get welcome message
   */
  async getWelcomeMessage(): Promise<string> {
    return await this.getText(this.welcomeMessage);
  }

  /**
   * Check if user is logged in
   */
  async isLoggedIn(): Promise<boolean> {
    return await this.isVisible(this.userProfile);
  }

  /**
   * Logout from application
   */
  async logout(): Promise<void> {
    await this.clickElement(this.logoutButton);
  }

  /**
   * Check if navigation menu is visible
   */
  async isNavigationVisible(): Promise<boolean> {
    return await this.isVisible(this.navigationMenu);
  }

  /**
   * Navigate to a menu item
   */
  async navigateToMenuItem(menuItem: string): Promise<void> {
    const menuLocator = this.page.locator(`nav a:has-text("${menuItem}"), .navigation a:has-text("${menuItem}")`);
    await this.clickElement(menuLocator);
  }
}

