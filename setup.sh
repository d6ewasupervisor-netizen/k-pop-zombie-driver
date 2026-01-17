#!/bin/bash

# 🚗🧟 K-Pop Zombie Road Warrior - Quick Setup Script
# This script sets up your complete web app in minutes!

set -e

echo "================================"
echo "🚗 K-Pop Zombie Road Warrior 🧟"
echo "Quick Setup Script"
echo "================================"
echo ""

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if project directory exists
if [ ! -f "package.json" ]; then
    echo -e "${RED}Error: package.json not found!${NC}"
    echo "Please run this script from the project root directory."
    exit 1
fi

echo -e "${GREEN}✓${NC} Found project files"
echo ""

# Step 1: Install dependencies
echo "📦 Step 1: Installing dependencies..."
if npm install; then
    echo -e "${GREEN}✓${NC} Dependencies installed"
else
    echo -e "${RED}✗${NC} Failed to install dependencies"
    exit 1
fi
echo ""

# Step 2: Check for TORCS assets
echo "🏎️  Step 2: Checking for TORCS assets..."
if [ -d "public/assets/tracks" ]; then
    echo -e "${GREEN}✓${NC} TORCS assets found"
else
    echo -e "${YELLOW}!${NC} TORCS assets not found (optional)"
    echo "   Game will use procedural graphics"
fi
echo ""

# Step 3: Test build
echo "🔨 Step 3: Testing build..."
if npm run build; then
    echo -e "${GREEN}✓${NC} Build successful"
else
    echo -e "${RED}✗${NC} Build failed"
    exit 1
fi
echo ""

# Step 4: Ask about GitHub deployment
echo "🌐 Step 4: GitHub Pages Deployment"
read -p "Do you want to deploy to GitHub Pages? (y/n): " deploy_choice

if [ "$deploy_choice" = "y" ] || [ "$deploy_choice" = "Y" ]; then
    echo ""
    read -p "Enter your GitHub username: " gh_username
    read -p "Enter repository name [kpop-zombie-driver-ed]: " repo_name
    repo_name=${repo_name:-kpop-zombie-driver-ed}
    
    echo ""
    echo "Updating configuration files..."
    
    # Update package.json homepage
    if [[ "$OSTYPE" == "darwin"* ]]; then
        # macOS
        sed -i '' "s|\"homepage\":.*|\"homepage\": \"https://$gh_username.github.io/$repo_name\",|" package.json
        # Update vite.config.js
        sed -i '' "s|base:.*|base: '/$repo_name/',|" vite.config.js
    else
        # Linux
        sed -i "s|\"homepage\":.*|\"homepage\": \"https://$gh_username.github.io/$repo_name\",|" package.json
        # Update vite.config.js
        sed -i "s|base:.*|base: '/$repo_name/',|" vite.config.js
    fi
    
    echo -e "${GREEN}✓${NC} Configuration updated"
    echo ""
    
    # Initialize git if needed
    if [ ! -d ".git" ]; then
        echo "Initializing git repository..."
        git init
        git add .
        git commit -m "Initial commit: K-Pop Zombie Road Warrior"
        git branch -M main
        echo -e "${GREEN}✓${NC} Git repository initialized"
    fi
    
    # Add remote if not exists
    if ! git remote get-url origin > /dev/null 2>&1; then
        echo "Adding GitHub remote..."
        git remote add origin "https://github.com/$gh_username/$repo_name.git"
        echo -e "${GREEN}✓${NC} Remote added"
    fi
    
    echo ""
    echo "Ready to deploy! Run these commands:"
    echo ""
    echo "  git push -u origin main"
    echo "  npm run deploy"
    echo ""
    echo "Your game will be live at:"
    echo "  https://$gh_username.github.io/$repo_name/"
    echo ""
else
    echo "Skipping deployment setup"
fi

# Step 5: Start dev server
echo ""
echo "================================"
echo -e "${GREEN}✓ Setup Complete!${NC}"
echo "================================"
echo ""
echo "🎮 To start the game locally:"
echo "   npm run dev"
echo ""
echo "🌐 To deploy to GitHub Pages:"
echo "   npm run deploy"
echo ""
echo "📚 For more info, see:"
echo "   - README.md"
echo "   - DEPLOYMENT_GUIDE.md"
echo ""
echo "Good luck on your Washington State driver's test! 🎓🚗"
echo ""
