# Playwright Angular Setup Script (PowerShell)
# This script helps you set up the project quickly on Windows

$ErrorActionPreference = "Stop"

Write-Host "🎭 Playwright Angular Test Framework Setup" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
try {
    $nodeVersion = node --version
    Write-Host "✅ Node.js version: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ Node.js is not installed!" -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org/" -ForegroundColor Yellow
    exit 1
}

# Check if npm is installed
try {
    $npmVersion = npm --version
    Write-Host "✅ npm version: $npmVersion" -ForegroundColor Green
    Write-Host ""
} catch {
    Write-Host "❌ npm is not installed!" -ForegroundColor Red
    exit 1
}

# Install dependencies
Write-Host "📦 Installing dependencies..." -ForegroundColor Yellow
npm install

Write-Host ""
Write-Host "🌐 Installing Playwright browsers..." -ForegroundColor Yellow
npx playwright install --with-deps

# Create .env file if it doesn't exist
if (-not (Test-Path .env)) {
    Write-Host ""
    Write-Host "📝 Creating .env file..." -ForegroundColor Yellow
    
    $envContent = @"
# Base URL for the Angular application
BASE_URL=http://localhost:4200

# Test environment
ENVIRONMENT=local

# Test user credentials (for testing purposes only)
TEST_USER_EMAIL=test@example.com
TEST_USER_PASSWORD=Test@123

# API endpoints
API_BASE_URL=http://localhost:3000/api

# Timeouts (in milliseconds)
DEFAULT_TIMEOUT=30000
NAVIGATION_TIMEOUT=30000
ACTION_TIMEOUT=10000

# Browser settings
HEADLESS=false
SLOW_MO=0

# Debugging
DEBUG=false
TRACE=false
"@
    
    $envContent | Out-File -FilePath .env -Encoding utf8
    Write-Host "✅ .env file created" -ForegroundColor Green
} else {
    Write-Host "ℹ️  .env file already exists, skipping..." -ForegroundColor Blue
}

Write-Host ""
Write-Host "✅ Setup completed successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "📚 Next steps:" -ForegroundColor Cyan
Write-Host "   1. Update the BASE_URL in .env file with your Angular app URL"
Write-Host "   2. Update selectors in page objects to match your application"
Write-Host "   3. Run example tests: npm test tests/e2e/example.spec.ts"
Write-Host "   4. Read GETTING_STARTED.md for detailed instructions"
Write-Host ""
Write-Host "🚀 Quick commands:" -ForegroundColor Cyan
Write-Host "   npm test              # Run all tests"
Write-Host "   npm run test:headed   # Run tests in headed mode"
Write-Host "   npm run test:ui       # Run tests in UI mode"
Write-Host "   npm run codegen       # Generate test code"
Write-Host ""
Write-Host "Happy testing! 🎭" -ForegroundColor Green

