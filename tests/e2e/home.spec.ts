import { test, expect } from '../fixtures/test-fixtures';

/**
 * Home Page Tests
 * 
 * These tests verify the home page functionality.
 * Uses the authenticatedPage fixture to ensure user is logged in.
 * 
 * Test Tags: @smoke @home @regression
 */

test.describe('Home Page', () => {
  
  /**
   * Test: Verify home page loads after login
   * Tags: @smoke
   */
  test('should display home page after successful login', async ({ authenticatedPage, homePage }) => {
    // The authenticatedPage fixture already logs in the user
    await homePage.navigate();
    
    // Assert: Verify we're on the home page
    await expect(authenticatedPage).toHaveURL(/.*home/);
    
    // Verify navigation is visible
    const navVisible = await homePage.isNavigationVisible();
    expect(navVisible).toBeTruthy();
  });

  /**
   * Test: Verify user can logout
   * Tags: @smoke
   */
  test('should logout successfully', async ({ authenticatedPage, homePage }) => {
    await homePage.navigate();
    
    // Act: Logout
    await homePage.logout();
    
    // Assert: Verify redirected to login page
    await expect(authenticatedPage).toHaveURL(/.*login/);
  });

  /**
   * Test: Verify welcome message is displayed
   * Tags: @regression
   */
  test('should display welcome message', async ({ authenticatedPage, homePage }) => {
    await homePage.navigate();
    
    // Get welcome message
    const welcomeMessage = await homePage.getWelcomeMessage();
    
    // Assert: Message should not be empty
    expect(welcomeMessage.length).toBeGreaterThan(0);
  });

  /**
   * Test: Verify user profile is visible
   * Tags: @regression
   */
  test('should show user profile when logged in', async ({ homePage }) => {
    await homePage.navigate();
    
    // Check if user is logged in
    const isLoggedIn = await homePage.isLoggedIn();
    
    // Assert
    expect(isLoggedIn).toBeTruthy();
  });
});

/**
 * Home Page Navigation Tests
 * Tests for navigating to different sections from home page
 */
test.describe('Home Page Navigation', () => {
  
  test('should navigate to different menu items', async ({ authenticatedPage, homePage }) => {
    await homePage.navigate();
    
    // This is an example - update menu items based on your app
    // await homePage.navigateToMenuItem('Dashboard');
    // await expect(authenticatedPage).toHaveURL(/.*dashboard/);
  });
});

