#!/bin/bash

# FlashCard Master Setup Script
# This script helps you set up the development environment

echo "🎴 FlashCard Master Setup"
echo "=========================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node --version)"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed"
    exit 1
fi

echo "✅ npm version: $(npm --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo "✅ Dependencies installed successfully"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo ""

# Check if expo-cli is installed globally
if ! command -v expo &> /dev/null; then
    echo "⚠️  Expo CLI is not installed globally"
    echo "Would you like to install it? (recommended for easier development)"
    read -p "Install Expo CLI globally? (y/n): " -n 1 -r
    echo ""
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        npm install -g expo-cli
        echo "✅ Expo CLI installed"
    fi
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Add your app icons to the assets/ directory"
echo "2. Update app.json with your bundle identifier"
echo "3. Run 'npm start' to start the development server"
echo ""
echo "Quick commands:"
echo "  npm start     - Start development server"
echo "  npm run ios   - Run on iOS simulator"
echo ""
echo "📚 Documentation:"
echo "  QUICK_START.md        - Get started in 5 minutes"
echo "  README.md             - Full documentation"
echo "  APP_STORE_GUIDE.md    - Deploy to App Store"
echo ""
echo "Happy coding! 🚀"

