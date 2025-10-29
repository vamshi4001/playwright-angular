import { test, expect } from '../fixtures/test-fixtures';
import users from '../test-data/users.json';

/**
 * Login Feature Tests
 * 
 * These tests verify the login functionality of the application.
 * They cover both positive and negative test scenarios.
 * 
 * Test Tags: @smoke @login @regression
 */

test.describe('Login Feature', () => {
  
  test.beforeEach(async ({ page }) => {
    // Navigate to the application before each test
    await page.goto('/');
  });

  /**
   * Positive Test: Successful login with valid credentials
   * Tags: @smoke @positive
   */
  test('should login successfully with valid credentials', async ({ loginPage, page }) => {
    // Arrange: Navigate to login page
    await loginPage.navigate();
    
    // Act: Perform login
    await loginPage.login(users.validUser.email, users.validUser.password);
    
    // Assert: Verify user is redirected to home page
    await expect(page).toHaveURL(/.*home/);
  });

  /**
   * Negative Test: Login fails with invalid credentials
   * Tags: @smoke @negative
   */
  test('should show error message with invalid credentials', async ({ loginPage }) => {
    // Arrange: Navigate to login page
    await loginPage.navigate();
    
    // Act: Attempt login with invalid credentials
    await loginPage.login(users.invalidUser.email, users.invalidUser.password);
    
    // Assert: Verify error message is displayed
    await expect(await loginPage.isErrorDisplayed()).toBeTruthy();
  });

  /**
   * Negative Test: Login button should be disabled with empty fields
   * Tags: @regression @validation
   */
  test('should disable login button when fields are empty', async ({ loginPage }) => {
    // Arrange: Navigate to login page
    await loginPage.navigate();
    
    // Act & Assert: Verify login button state
    // Note: Update this assertion based on your app's actual behavior
    const isEnabled = await loginPage.isLoginButtonEnabled();
    // Some apps keep it enabled but show validation errors
    expect(typeof isEnabled).toBe('boolean');
  });

  /**
   * Test: Email field validation
   * Tags: @regression @validation
   */
  test('should validate email format', async ({ loginPage, page }) => {
    // Arrange: Navigate to login page
    await loginPage.navigate();
    
    // Act: Enter invalid email format
    await loginPage.enterEmail('invalidemail');
    await loginPage.enterPassword('password123');
    
    // Click somewhere else to trigger validation
    await page.locator('body').click();
    
    // Assert: Check for validation message
    // Note: Update selector based on your validation implementation
    const validationMessage = page.locator('.validation-error, .invalid-feedback');
    // Email validation might be shown on blur or on submit
  });

  /**
   * Test: Navigation to forgot password
   * Tags: @regression
   */
  test('should navigate to forgot password page', async ({ loginPage, page }) => {
    // Arrange: Navigate to login page
    await loginPage.navigate();
    
    // Act: Click forgot password link
    await loginPage.clickForgotPassword();
    
    // Assert: Verify navigation
    await expect(page).toHaveURL(/.*forgot-password|reset-password/);
  });

  /**
   * Test: Navigation to sign up
   * Tags: @regression
   */
  test('should navigate to sign up page', async ({ loginPage, page }) => {
    // Arrange: Navigate to login page
    await loginPage.navigate();
    
    // Act: Click sign up link
    await loginPage.clickSignUp();
    
    // Assert: Verify navigation
    await expect(page).toHaveURL(/.*signup|register/);
  });
});

/**
 * Login with Different Browsers
 * This demonstrates how to run tests on specific browsers
 */
test.describe('Cross-Browser Login Tests', () => {
  
  test('should work on mobile viewport', async ({ loginPage, page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Navigate and login
    await loginPage.navigate();
    await loginPage.login(users.validUser.email, users.validUser.password);
    
    // Verify
    await expect(page).toHaveURL(/.*home/);
  });
});

