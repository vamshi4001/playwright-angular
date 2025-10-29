#!/bin/bash

# Playwright Angular Setup Script
# This script helps you set up the project quickly

set -e

echo "🎭 Playwright Angular Test Framework Setup"
echo "=========================================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed!"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"
echo "✅ npm version: $(npm --version)"
echo ""

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed!"
    echo "Please install npm"
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

echo ""
echo "🌐 Installing Playwright browsers..."
npx playwright install --with-deps

# Create .env file if it doesn't exist
if [ ! -f .env ]; then
    echo ""
    echo "📝 Creating .env file..."
    cat > .env << EOL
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
EOL
    echo "✅ .env file created"
else
    echo "ℹ️  .env file already exists, skipping..."
fi

echo ""
echo "✅ Setup completed successfully!"
echo ""
echo "📚 Next steps:"
echo "   1. Update the BASE_URL in .env file with your Angular app URL"
echo "   2. Update selectors in page objects to match your application"
echo "   3. Run example tests: npm test tests/e2e/example.spec.ts"
echo "   4. Read GETTING_STARTED.md for detailed instructions"
echo ""
echo "🚀 Quick commands:"
echo "   npm test              # Run all tests"
echo "   npm run test:headed   # Run tests in headed mode"
echo "   npm run test:ui       # Run tests in UI mode"
echo "   npm run codegen       # Generate test code"
echo ""
echo "Happy testing! 🎭"

