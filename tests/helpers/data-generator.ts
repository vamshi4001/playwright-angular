/**
 * Data Generator Helper
 * 
 * Generates random test data to avoid conflicts in test execution.
 * Useful for creating unique emails, usernames, etc.
 */
export class DataGenerator {
  /**
   * Generate a random string
   */
  static randomString(length: number = 10): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  /**
   * Generate a random email
   */
  static randomEmail(): string {
    return `test_${this.randomString(8)}@example.com`;
  }

  /**
   * Generate a random username
   */
  static randomUsername(): string {
    return `user_${this.randomString(8)}`;
  }

  /**
   * Generate a random number within range
   */
  static randomNumber(min: number = 0, max: number = 100): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  /**
   * Generate a timestamp string
   */
  static timestamp(): string {
    return new Date().getTime().toString();
  }

  /**
   * Generate a random phone number
   */
  static randomPhone(): string {
    return `+1${this.randomNumber(1000000000, 9999999999)}`;
  }

  /**
   * Generate random date in the past
   */
  static randomPastDate(daysAgo: number = 365): Date {
    const date = new Date();
    date.setDate(date.getDate() - this.randomNumber(1, daysAgo));
    return date;
  }
}

