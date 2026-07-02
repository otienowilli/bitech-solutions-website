#!/bin/bash

# ════════════════════════════════════════════════════════════════════════════
#  PUSH BI-TECH SOLUTIONS WEBSITE TO YOUR GITHUB
# ════════════════════════════════════════════════════════════════════════════

echo ""
echo "╔══════════════════════════════════════════════════════════════════════╗"
echo "║     PUSH BI-TECH SOLUTIONS WEBSITE TO YOUR GITHUB REPOSITORY         ║"
echo "╚══════════════════════════════════════════════════════════════════════╝"
echo ""

# Check if we're in the right directory
if [ ! -f "index.html" ]; then
    echo "❌ Error: Please run this script from /workspace directory"
    exit 1
fi

echo "📋 Step 1: Create GitHub Repository First!"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "Before running the commands below, you need to:"
echo "  1. Go to: https://github.com/new"
echo "  2. Repository name: bitech-solutions-website"
echo "  3. Description: Professional ecommerce website with WordPress-like features"
echo "  4. Make it PUBLIC"
echo "  5. DO NOT check any boxes (no README, no .gitignore, no license)"
echo "  6. Click 'Create repository'"
echo ""
read -p "Have you created the GitHub repository? (y/n) " -n 1 -r
echo ""

if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "❌ Please create the repository first, then run this script again."
    exit 1
fi

echo ""
echo "📋 Step 2: Enter Your GitHub Username"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
read -p "Enter your GitHub username: " github_username

if [ -z "$github_username" ]; then
    echo "❌ Username cannot be empty"
    exit 1
fi

echo ""
echo "📋 Step 3: Connecting to GitHub and Pushing..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# Remove existing remote if it exists
git remote remove origin 2>/dev/null

# Add remote
echo "🔗 Adding GitHub remote..."
git remote add origin "https://github.com/$github_username/bitech-solutions-website.git"

if [ $? -ne 0 ]; then
    echo "❌ Failed to add remote. Please check your username."
    exit 1
fi

# Rename branch to main
echo "📝 Renaming branch to main..."
git branch -M main

# Push to GitHub
echo "🚀 Pushing to GitHub..."
echo ""
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "╔══════════════════════════════════════════════════════════════════════╗"
    echo "║                    ✅ SUCCESS! PUSHED TO GITHUB!                      ║"
    echo "╚══════════════════════════════════════════════════════════════════════╝"
    echo ""
    echo "🎉 Your website is now on GitHub!"
    echo ""
    echo "📍 Repository URL:"
    echo "   https://github.com/$github_username/bitech-solutions-website"
    echo ""
    echo "📋 Next Step: Enable GitHub Pages for FREE hosting"
    echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
    echo ""
    echo "1. Go to: https://github.com/$github_username/bitech-solutions-website/settings/pages"
    echo "2. Under 'Source', select: Branch: main, Folder: / (root)"
    echo "3. Click 'Save'"
    echo "4. Wait 1-2 minutes"
    echo "5. Your site will be live at:"
    echo "   https://$github_username.github.io/bitech-solutions-website/"
    echo ""
    echo "╔══════════════════════════════════════════════════════════════════════╗"
    echo "║                  🌟 WEBSITE DEPLOYMENT COMPLETE! 🌟                   ║"
    echo "╚══════════════════════════════════════════════════════════════════════╝"
    echo ""
else
    echo ""
    echo "╔══════════════════════════════════════════════════════════════════════╗"
    echo "║                    ⚠️  PUSH FAILED - MANUAL STEPS                     ║"
    echo "╚══════════════════════════════════════════════════════════════════════╝"
    echo ""
    echo "If you got an authentication error, you need to:"
    echo ""
    echo "Option 1: Use Personal Access Token (Recommended)"
    echo "  1. Go to: https://github.com/settings/tokens"
    echo "  2. Click 'Generate new token (classic)'"
    echo "  3. Give it a name and select 'repo' scope"
    echo "  4. Copy the token"
    echo "  5. When prompted for password, paste the token"
    echo ""
    echo "Option 2: Use GitHub CLI"
    echo "  gh auth login"
    echo "  gh repo create bitech-solutions-website --public --source=. --push"
    echo ""
    echo "Option 3: Manual Push"
    echo "  git remote add origin https://github.com/$github_username/bitech-solutions-website.git"
    echo "  git branch -M main"
    echo "  git push -u origin main"
    echo ""
fi
