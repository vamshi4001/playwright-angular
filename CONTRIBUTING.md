# Contributing to Playwright Angular Framework

Thank you for considering contributing to this project! This document provides guidelines for contributing.

## How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:
- Clear description of the bug
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Environment details (OS, Node version, etc.)

### Suggesting Enhancements

For feature requests, please:
- Check if the feature already exists
- Clearly describe the feature and its benefits
- Provide examples if possible

### Pull Requests

1. **Fork the repository**

2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Write clean, readable code
   - Follow existing code style
   - Add comments for complex logic
   - Update documentation if needed

4. **Test your changes**
   ```bash
   npm test
   ```

5. **Commit your changes**
   ```bash
   git commit -m "Add: description of your changes"
   ```
   
   Use conventional commit messages:
   - `Add:` for new features
   - `Fix:` for bug fixes
   - `Update:` for updates to existing features
   - `Docs:` for documentation changes
   - `Refactor:` for code refactoring

6. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Create a Pull Request**
   - Provide a clear description
   - Reference any related issues
   - Ensure all tests pass

## Code Style Guidelines

### TypeScript/JavaScript

- Use TypeScript for all new code
- Use 2 spaces for indentation
- Use meaningful variable and function names
- Add JSDoc comments for public methods
- Use async/await instead of promises

**Example:**
```typescript
/**
 * Login to the application
 * @param email User email address
 * @param password User password
 */
async login(email: string, password: string): Promise<void> {
  await this.emailInput.fill(email);
  await this.passwordInput.fill(password);
  await this.loginButton.click();
}
```

### Test Structure

Follow the Arrange-Act-Assert (AAA) pattern:

```typescript
test('should login successfully', async ({ loginPage, page }) => {
  // Arrange: Set up test data and initial state
  await loginPage.navigate();
  
  // Act: Perform the action being tested
  await loginPage.login('test@example.com', 'password');
  
  // Assert: Verify the expected outcome
  await expect(page).toHaveURL(/.*home/);
});
```

### Page Objects

- One page object per page/component
- Extend BasePage for pages
- Keep locators private
- Expose only public methods
- Use descriptive method names

**Example:**
```typescript
export class LoginPage extends BasePage {
  private readonly emailInput: Locator;
  private readonly passwordInput: Locator;
  
  constructor(page: Page) {
    super(page);
    this.emailInput = page.locator('#email');
    this.passwordInput = page.locator('#password');
  }
  
  async login(email: string, password: string): Promise<void> {
    // Implementation
  }
}
```

## Project Structure

When adding new files, follow the existing structure:

```
tests/
├── e2e/              # E2E test files
├── api/              # API test files
├── page-objects/
│   ├── pages/        # Full page objects
│   └── components/   # Reusable components
├── helpers/          # Utility functions
├── fixtures/         # Test fixtures
└── test-data/        # Test data files
```

## Testing Guidelines

### Writing Tests

- Write descriptive test names
- One assertion per test (when possible)
- Use data-driven testing for similar scenarios
- Add tags for test organization (@smoke, @regression)
- Keep tests independent (no dependencies between tests)

### Test Coverage

When adding new features:
- Add positive test cases
- Add negative test cases
- Add edge cases
- Update documentation

### Running Tests Before Submitting

```bash
# Run all tests
npm test

# Run linter (if configured)
npm run lint

# Run in headed mode to verify visually
npm run test:headed
```

## Documentation

### Updating README

If your changes affect usage:
- Update README.md
- Add examples
- Update command references
- Keep sections for both audiences (Selenium users and Angular developers)

### Code Comments

- Add comments for complex logic
- Use JSDoc for public APIs
- Explain "why" not "what" (code should be self-explanatory)

## Commit Message Guidelines

Use clear, descriptive commit messages:

```
Add: User profile page object and tests

- Created ProfilePage class
- Added tests for profile viewing
- Added tests for profile editing
- Updated test-data with profile information
```

## Questions?

If you have questions about contributing:
- Check existing issues and PRs
- Create a new issue with "Question:" prefix
- Review the main README.md for documentation

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Focus on constructive feedback
- Help others learn

## License

By contributing, you agree that your contributions will be licensed under the same license as the project (MIT License).

---

Thank you for contributing! 🎭

