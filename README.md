# 🎭 Playwright Test Automation for Angular

A complete, production-ready Playwright test framework for Angular applications. Perfect for teams transitioning from Selenium or starting fresh with modern E2E testing.

[![Playwright](https://img.shields.io/badge/Playwright-1.40-45ba4b?logo=playwright)](https://playwright.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue?logo=typescript)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

## 🚀 Quick Start (2 Minutes)

```bash
# 1. Install dependencies
npm install && npx playwright install --with-deps

# 2. Configure (create .env file)
echo "BASE_URL=http://localhost:4200" > .env

# 3. Run tests
npm run test:ui
```

**That's it!** You now have a working test framework.

---

## 📖 Table of Contents

- [Installation](#installation)
- [For Selenium Users](#for-selenium-users) ← **Start here if coming from Selenium**
- [For Angular Developers](#for-angular-developers) ← **Skip to this if you know JS/TS**
- [Project Structure](#project-structure)
- [Writing Tests](#writing-tests)
- [Running Tests](#running-tests)
- [Page Object Model](#page-object-model)
- [Configuration](#configuration)
- [Common Commands](#common-commands)
- [Debugging](#debugging)
- [CI/CD](#cicd)
- [Troubleshooting](#troubleshooting)

---

## 📦 Installation

### Prerequisites

- **Node.js 16+**: Download from [nodejs.org](https://nodejs.org/)
- **Your Angular app** running (or URL to test environment)

### Automated Setup (Recommended)

```bash
# Mac/Linux
./setup.sh

# Windows (PowerShell)
.\setup.ps1
```

### Manual Setup

```bash
# Install dependencies
npm install

# Install browsers
npx playwright install --with-deps

# Create .env file
cp .env.example .env

# Edit .env and set your Angular app URL
# BASE_URL=http://localhost:4200
```

### Verify Installation

```bash
npm test tests/e2e/example.spec.ts
```

If tests pass, you're ready to go! 🎉

---

## 🔄 For Selenium Users

**New to JavaScript/TypeScript?** This section is for you.

### What is Playwright?

Playwright is a modern browser automation framework by Microsoft. Think of it as Selenium WebDriver's successor.

**Key Differences:**

| Selenium WebDriver | Playwright |
|-------------------|------------|
| Manual driver setup (chromedriver) | Auto-installs browsers |
| Explicit waits needed | Auto-waiting built-in |
| Complex async handling | Simple async/await |
| Single browser at a time | Multiple contexts easy |
| No network interception | Built-in network control |
| Separate tools for videos | Built-in recording |

### Quick TypeScript Primer

If you know Java/C#, TypeScript will feel familiar:

```typescript
// Variables (like: String name = "test";)
let name: string = "test";
let age: number = 30;
let active: boolean = true;

// Arrays (like: String[] names)
let names: string[] = ["John", "Jane"];

// Functions (like Java methods)
function login(username: string, password: string): void {
    // function body
}

// Classes (just like Java/C#)
class LoginPage {
    private email: string;
    
    constructor(email: string) {
        this.email = email;
    }
    
    async login(): Promise<void> {
        // method implementation
    }
}
```

### Code Comparison: Selenium vs Playwright

**Selenium (Java):**
```java
WebDriver driver = new ChromeDriver();
driver.get("https://example.com");
WebDriverWait wait = new WebDriverWait(driver, 10);
WebElement email = wait.until(
    ExpectedConditions.elementToBeClickable(By.id("email"))
);
email.sendKeys("test@example.com");
driver.findElement(By.id("submit")).click();
```

**Playwright (TypeScript):**
```typescript
const page = await browser.newPage();
await page.goto('https://example.com');
await page.locator('#email').fill('test@example.com');
await page.locator('#submit').click(); // Auto-waits!
```

**No WebDriverWait needed!** Playwright waits automatically.

### Common Operations Cheat Sheet

| Operation | Selenium | Playwright |
|-----------|----------|------------|
| Open URL | `driver.get(url)` | `page.goto(url)` |
| Find element | `driver.findElement(By.id("id"))` | `page.locator('#id')` |
| Click | `element.click()` | `locator.click()` |
| Type text | `element.sendKeys("text")` | `locator.fill("text")` |
| Get text | `element.getText()` | `locator.textContent()` |
| Wait | `WebDriverWait` | Auto-waiting! |
| Screenshot | `TakesScreenshot` | `page.screenshot()` |
| Execute JS | `JavascriptExecutor` | `page.evaluate()` |
| Quit | `driver.quit()` | `browser.close()` |

### npm Commands (Like Maven)

```bash
npm install          # Like: mvn install
npm test            # Like: mvn test
npm run <script>    # Like: mvn <goal>
```

---

## 🅰️ For Angular Developers

**Already know JavaScript/TypeScript?** Skip the above section.

This framework provides:
- ✅ Pre-configured TypeScript setup
- ✅ Page Object Model architecture
- ✅ Angular-specific wait helpers
- ✅ Example tests to learn from
- ✅ CI/CD ready (GitHub Actions)

**Quick Start:**
1. Install: `npm install && npx playwright install --with-deps`
2. Configure: Set `BASE_URL` in `.env`
3. Run: `npm run test:ui`
4. Learn: Check `tests/e2e/example.spec.ts`

---

## 📁 Project Structure

```
playwright-angular/
├── tests/
│   ├── e2e/                       # Your E2E tests
│   │   ├── example.spec.ts       # Examples for learning
│   │   ├── login.spec.ts         # Login tests
│   │   └── home.spec.ts          # Home page tests
│   │
│   ├── api/                       # API tests
│   │   └── api-example.spec.ts
│   │
│   ├── page-objects/              # Page Object Model
│   │   ├── base.page.ts          # Base class
│   │   ├── pages/                # Page classes
│   │   │   ├── login.page.ts
│   │   │   └── home.page.ts
│   │   └── components/           # Reusable components
│   │       └── header.component.ts
│   │
│   ├── helpers/                   # Utilities
│   │   ├── config.ts             # Configuration
│   │   ├── wait-helper.ts        # Wait utilities
│   │   ├── data-generator.ts     # Test data
│   │   └── assertion-helper.ts   # Assertions
│   │
│   ├── fixtures/                  # Test fixtures
│   │   └── test-fixtures.ts
│   │
│   └── test-data/                 # Test data
│       └── users.json
│
├── playwright.config.ts           # Playwright config
├── tsconfig.json                  # TypeScript config
├── package.json                   # Dependencies
└── .env                          # Your settings
```

**Key Folders:**
- `tests/e2e/` - Write your tests here
- `tests/page-objects/` - Create page objects here
- `tests/helpers/` - Utility functions
- `tests/test-data/` - Test data (JSON files)

---

## ✍️ Writing Tests

### Basic Test Structure

```typescript
import { test, expect } from '@playwright/test';

test.describe('Login Feature', () => {
  
  test('should login successfully', async ({ page }) => {
    // Arrange: Navigate to page
    await page.goto('/login');
    
    // Act: Perform actions
    await page.locator('#email').fill('test@example.com');
    await page.locator('#password').fill('password123');
    await page.locator('button[type="submit"]').click();
    
    // Assert: Verify outcome
    await expect(page).toHaveURL(/.*home/);
  });
});
```

### Using Page Objects (Recommended)

```typescript
import { test, expect } from '../fixtures/test-fixtures';

test('should login successfully', async ({ loginPage, page }) => {
  await loginPage.navigate();
  await loginPage.login('test@example.com', 'password123');
  await expect(page).toHaveURL(/.*home/);
});
```

### Creating a Page Object

```typescript
import { Page, Locator } from '@playwright/test';
import { BasePage } from '../base.page';

export class LoginPage extends BasePage {
  // Locators (private)
  private readonly emailInput: Locator;
  private readonly passwordInput: Locator;
  private readonly submitButton: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.locator('#email');
    this.passwordInput = page.locator('#password');
    this.submitButton = page.locator('button[type="submit"]');
  }

  // Actions (public)
  async navigate(): Promise<void> {
    await super.navigate('/login');
  }

  async login(email: string, password: string): Promise<void> {
    await this.fillInput(this.emailInput, email);
    await this.fillInput(this.passwordInput, password);
    await this.clickElement(this.submitButton);
  }
}
```

### Finding Element Selectors

**Don't guess! Use code generation:**

```bash
npm run codegen http://localhost:4200
```

This opens your app and records your actions, generating the exact selectors you need.

**Manual selection (Chrome DevTools):**
1. Right-click element → Inspect
2. Use selector from HTML
3. Test in Playwright

**Selector Priority (best to worst):**
1. `page.getByRole('button', { name: 'Login' })` - Most resilient
2. `page.getByTestId('submit-button')` - Requires test IDs
3. `page.locator('#submit')` - ID selectors
4. `page.locator('.btn-submit')` - Class selectors
5. `page.locator('xpath=//button')` - Last resort

---

## 🏃 Running Tests

### Interactive UI Mode (Recommended for Development)

```bash
npm run test:ui
```

Opens a browser interface where you can:
- See all tests
- Run tests by clicking
- Watch tests execute
- Debug failures
- Time travel through test steps

### Headless Mode (CI/CD)

```bash
npm test
```

Runs all tests without opening browser (faster).

### Headed Mode (See Browser)

```bash
npm run test:headed
```

Watch the browser while tests run (useful for debugging).

### Debug Mode

```bash
npm run test:debug
```

Opens Playwright Inspector to step through tests line by line.

### Specific Browsers

```bash
npm run test:chrome     # Chrome only
npm run test:firefox    # Firefox only
npm run test:safari     # Safari only
npm run test:mobile     # Mobile browsers
```

### By Test Tags

```bash
npm run test:smoke      # @smoke tests
npm run test:regression # @regression tests
```

### Specific Files

```bash
npm test tests/e2e/login.spec.ts
npm test tests/api/
```

---

## ⚙️ Configuration

### Environment Variables (.env)

```bash
# Application
BASE_URL=http://localhost:4200
API_BASE_URL=http://localhost:3000/api
ENVIRONMENT=local

# Test Users
TEST_USER_EMAIL=test@example.com
TEST_USER_PASSWORD=Test@123

# Timeouts (milliseconds)
DEFAULT_TIMEOUT=30000
NAVIGATION_TIMEOUT=30000
ACTION_TIMEOUT=10000

# Browser
HEADLESS=false
SLOW_MO=0

# Debugging
DEBUG=false
TRACE=false
```

### Playwright Config (playwright.config.ts)

```typescript
export default defineConfig({
  testDir: './tests',
  timeout: 30 * 1000,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:4200',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },
  
  projects: [
    { name: 'chromium' },
    { name: 'firefox' },
    { name: 'webkit' },
  ],
});
```

### TypeScript Paths (tsconfig.json)

Cleaner imports with path aliases:

```typescript
// Instead of: import { LoginPage } from '../../../page-objects/pages/login.page'
// Use:
import { LoginPage } from '@pages/login.page';

// Available aliases:
// @pages/*      → tests/page-objects/pages/*
// @components/* → tests/page-objects/components/*
// @helpers/*    → tests/helpers/*
// @fixtures/*   → tests/fixtures/*
// @data/*       → tests/test-data/*
```

---

## 📋 Common Commands

```bash
# Setup
npm install                    # Install dependencies
npx playwright install         # Install browsers
./setup.sh                     # Automated setup (Mac/Linux)
.\setup.ps1                    # Automated setup (Windows)

# Running Tests
npm test                       # Run all tests
npm run test:ui               # Interactive UI mode
npm run test:headed           # See browser
npm run test:debug            # Debug mode
npm run test:chrome           # Chrome only
npm run test:firefox          # Firefox only
npm run test:safari           # Safari/WebKit
npm run test:mobile           # Mobile browsers
npm run test:smoke            # Smoke tests
npm run test:regression       # Regression tests
npm run test:api              # API tests only
npm run test:e2e              # E2E tests only

# Code Generation
npm run codegen               # Generate test code
npm run codegen [URL]         # Generate for specific URL

# Reports
npm run report                # Open HTML report
npx playwright show-trace [trace.zip]  # View trace

# Development
npm run test -- --grep "login"  # Run tests matching "login"
npm run test -- tests/e2e/login.spec.ts:10  # Run specific line
npx playwright test --last-failed  # Re-run failed tests
npx playwright test --update-snapshots  # Update screenshots
```

---

## 🐛 Debugging

### Method 1: UI Mode (Recommended)

```bash
npm run test:ui
```

- Click on any test to run it
- See failures with screenshots
- Time travel through test execution
- Visual debugging interface

### Method 2: Debug Mode

```bash
npm run test:debug
```

Opens Playwright Inspector:
- Step through code line by line
- Pause execution
- Inspect page state
- View console logs

### Method 3: VS Code Debugging

1. Install "Playwright Test for VS Code" extension
2. Set breakpoints in your code
3. Click "Debug Test" in VS Code

### Method 4: Console Logging

```typescript
test('debug example', async ({ page }) => {
  console.log('Current URL:', page.url());
  
  const element = page.locator('#myElement');
  console.log('Element visible:', await element.isVisible());
  console.log('Element text:', await element.textContent());
  console.log('Element count:', await element.count());
});
```

### Method 5: Pause Execution

```typescript
test('pause example', async ({ page }) => {
  await page.goto('/login');
  await page.pause(); // Pauses here - opens inspector
  await page.locator('#email').fill('test@example.com');
});
```

### Debugging Tips

- **Use headed mode** to see what's happening: `npm run test:headed`
- **Slow down execution**: Set `SLOW_MO=1000` in `.env`
- **Take screenshots**: `await page.screenshot({ path: 'debug.png' })`
- **Check element exists**: `console.log(await page.locator('#id').count())`
- **Wait for Angular**: Use `WaitHelper.waitForAngular(page)` for Angular apps

### Viewing Test Results

When tests fail, Playwright automatically captures:
- 📸 **Screenshots**: `test-results/[test-name]/test-failed-1.png`
- 🎥 **Videos**: `test-results/[test-name]/video.webm`
- 🔍 **Traces**: `test-results/[test-name]/trace.zip`

View trace file:
```bash
npx playwright show-trace test-results/.../trace.zip
```

---

## 🔄 CI/CD

### GitHub Actions (Included)

Two workflows are provided:

**1. Main CI/CD** (`.github/workflows/playwright.yml`)
- Runs on push/PR
- Tests on multiple browsers
- Uploads reports as artifacts

**2. Scheduled Tests** (`.github/workflows/test-on-schedule.yml`)
- Runs daily at 2 AM UTC
- Full regression suite
- Long-term report retention

### Customizing for Your Project

Edit `.github/workflows/playwright.yml`:

```yaml
- name: Run Playwright tests
  run: npm test
  env:
    BASE_URL: ${{ secrets.BASE_URL }}  # Set in GitHub Settings
```

### Jenkins

```groovy
pipeline {
    agent any
    stages {
        stage('Install') {
            steps {
                sh 'npm ci'
                sh 'npx playwright install --with-deps'
            }
        }
        stage('Test') {
            steps {
                sh 'npm test'
            }
        }
    }
    post {
        always {
            publishHTML([
                reportDir: 'playwright-report',
                reportFiles: 'index.html',
                reportName: 'Playwright Report'
            ])
        }
    }
}
```

### Docker

```bash
# Run tests in Docker
docker-compose up playwright-tests

# With custom command
docker-compose run playwright-tests npm run test:headed
```

---

## 🆘 Troubleshooting

### Installation Issues

**"npm: command not found"**
- Install Node.js from https://nodejs.org/
- Restart terminal

**"Executable doesn't exist"**
```bash
npx playwright install --with-deps
```

**"Permission denied" (Mac/Linux)**
```bash
chmod +x setup.sh
```

**"Execution policy" error (Windows)**
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

### Test Failures

**"Timeout waiting for element"**

Common causes:
1. Selector is wrong (use codegen to verify)
2. Element hasn't loaded (wait for Angular)
3. Element is hidden/disabled

Solutions:
```typescript
// Use codegen to get correct selector
npm run codegen

// Wait for Angular to stabilize
import { WaitHelper } from '../helpers/wait-helper';
await WaitHelper.waitForAngular(page);

// Wait explicitly
await page.locator('#myElement').waitFor({ state: 'visible' });

// Check if element exists
console.log(await page.locator('#myElement').count()); // 0 = not found
```

**"Element not visible/clickable"**
```typescript
// Wait for element to be ready
await page.locator('#element').waitFor({ state: 'visible' });
await page.locator('#element').click({ force: true }); // Force click

// Or scroll into view first
await page.locator('#element').scrollIntoViewIfNeeded();
await page.locator('#element').click();
```

**Tests pass locally but fail on CI**
- Use `WaitHelper.waitForAngular(page)` before interactions
- Increase timeouts in `playwright.config.ts`
- Set `retries: 2` in CI environment

### Angular-Specific Issues

**Angular not ready when test runs**
```typescript
import { WaitHelper } from './helpers/wait-helper';

test('my test', async ({ page }) => {
  await page.goto('/');
  await WaitHelper.waitForAngular(page); // Wait for Angular
  // Now interact with elements
});
```

**Network requests not complete**
```typescript
await page.waitForLoadState('networkidle');
```

### Performance Issues

**Tests running slowly**
- Reduce workers: Set `workers: 1` in `playwright.config.ts`
- Disable videos: Set `video: 'off'`
- Run specific browser: `npm run test:chrome`

**Browser installation takes long**
- Expected: ~300-400 MB download
- Use Docker if repeated installs needed

---

## 🎓 Best Practices

### 1. Use Page Objects

✅ **Good:**
```typescript
test('login', async ({ loginPage }) => {
  await loginPage.login('user@test.com', 'password');
});
```

❌ **Bad:**
```typescript
test('login', async ({ page }) => {
  await page.locator('#email').fill('user@test.com');
  await page.locator('#password').fill('password');
});
```

### 2. Use Meaningful Test Names

✅ **Good:**
```typescript
test('should display error when login with invalid credentials', ...)
```

❌ **Bad:**
```typescript
test('test1', ...)
```

### 3. Follow AAA Pattern

```typescript
test('example', async ({ page }) => {
  // Arrange: Set up test state
  await page.goto('/login');
  
  // Act: Perform action
  await page.locator('#submit').click();
  
  // Assert: Verify outcome
  await expect(page).toHaveURL(/.*home/);
});
```

### 4. Use Test Data Files

✅ **Good:**
```typescript
import users from '../test-data/users.json';
await loginPage.login(users.validUser.email, users.validUser.password);
```

### 5. Use Fixtures for Setup

✅ **Good:**
```typescript
test('dashboard', async ({ authenticatedPage }) => {
  // Already logged in!
  await authenticatedPage.goto('/dashboard');
});
```

### 6. Keep Tests Independent

Each test should:
- Set up its own data
- Not depend on other tests
- Clean up after itself

### 7. Use Descriptive Locators

✅ **Good:**
```typescript
page.getByRole('button', { name: 'Submit' })
page.getByLabel('Email address')
page.getByTestId('submit-button')
```

❌ **Bad:**
```typescript
page.locator('div > div > span:nth-child(3)')
```

---

## 📚 Framework Architecture

### Design Patterns

**1. Page Object Model (POM)**
- Separates test logic from page structure
- One class per page/component
- Encapsulates locators and interactions

**2. Test Fixtures**
- Reusable test setup/teardown
- Dependency injection
- Shared test contexts

**3. Helper Pattern**
- Utility functions for common operations
- Stateless, reusable modules
- Wait helpers, data generators, assertions

**4. Data-Driven Testing**
- External test data (JSON files)
- Environment-specific configs
- Separates data from logic

### Layer Structure

```
Tests (test.spec.ts)
    ↓
Fixtures (test-fixtures.ts)
    ↓
Page Objects (*.page.ts)
    ↓
Base Page (base.page.ts)
    ↓
Helpers (wait-helper.ts, etc.)
    ↓
Playwright API
    ↓
Your Angular App
```

---

## 🤝 Contributing

Contributions welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

---

## 📄 License

MIT License - free to use and modify.

---

## 🔗 Resources

- **Playwright Docs**: https://playwright.dev/
- **TypeScript Handbook**: https://www.typescriptlang.org/docs/
- **Angular Testing**: https://angular.io/guide/testing
- **This Project**: Issues and PRs welcome!

---

## ⭐ Quick Reference Card

### Most Used Commands
```bash
npm run test:ui          # Interactive mode (best for dev)
npm run codegen          # Generate selectors
npm test                 # Run all tests
npm run test:debug       # Debug failing tests
npm run report           # View results
```

### Most Common Operations
```typescript
// Navigation
await page.goto('/login');

// Finding elements
page.locator('#id')                          // By ID
page.locator('.class')                       // By class
page.getByRole('button', { name: 'Login' })  // By role (best)
page.getByText('Welcome')                    // By text

// Actions
await locator.click();
await locator.fill('text');
await locator.selectOption('value');
await locator.check();  // checkbox/radio

// Assertions
await expect(page).toHaveURL(/.*home/);
await expect(locator).toBeVisible();
await expect(locator).toContainText('text');
await expect(locator).toHaveCount(5);

// Waiting
await page.waitForLoadState('networkidle');
await locator.waitFor({ state: 'visible' });
```

---

**🎉 You're all set! Start testing your Angular app with Playwright.**

**Questions?** Check the troubleshooting section above or open an issue.

**Ready to test?** Run: `npm run test:ui` 🚀
