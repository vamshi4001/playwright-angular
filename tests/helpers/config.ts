/**
 * Configuration Helper
 * 
 * Centralizes application configuration and environment variables.
 * Makes it easy to access environment-specific settings.
 */

export class Config {
  // Base URLs
  static readonly BASE_URL = process.env.BASE_URL || 'http://localhost:4200';
  static readonly API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:3000/api';
  
  // Environment
  static readonly ENVIRONMENT = process.env.ENVIRONMENT || 'local';
  
  // Timeouts
  static readonly DEFAULT_TIMEOUT = parseInt(process.env.DEFAULT_TIMEOUT || '30000');
  static readonly NAVIGATION_TIMEOUT = parseInt(process.env.NAVIGATION_TIMEOUT || '30000');
  static readonly ACTION_TIMEOUT = parseInt(process.env.ACTION_TIMEOUT || '10000');
  
  // Test User Credentials
  static readonly TEST_USER = {
    email: process.env.TEST_USER_EMAIL || 'test@example.com',
    password: process.env.TEST_USER_PASSWORD || 'Test@123'
  };
  
  // Browser Settings
  static readonly HEADLESS = process.env.HEADLESS === 'true';
  static readonly SLOW_MO = parseInt(process.env.SLOW_MO || '0');
  
  // Debugging
  static readonly DEBUG = process.env.DEBUG === 'true';
  static readonly TRACE = process.env.TRACE === 'true';
}

