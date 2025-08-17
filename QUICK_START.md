# Quick Start Guide

## Prerequisites
- macOS M1 machine
- Terminal access
- Git installed

## Step 1: Environment Setup (30 minutes)

### Install Node.js 22 LTS
```bash
# Install nvm if not already installed
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
source ~/.zshrc

# Install and use Node.js 22
nvm install 22
nvm use 22
nvm alias default 22

# Verify installation
node --version  # Should show v22.x.x
```

### Install Ghost CLI
```bash
npm install -g ghost-cli@latest
ghost --version
```

### Setup Local Ghost
```bash
# Create and navigate to local Ghost directory
mkdir -p ~/Development/PowerUpSkills_Ghost/local-ghost
cd ~/Development/PowerUpSkills_Ghost/local-ghost

# Install Ghost locally
ghost install local --development

# Start Ghost
ghost start
```

**Access Points:**
- Frontend: http://localhost:2368
- Admin: http://localhost:2368/ghost

## Step 2: Security Setup (10 minutes)

### Create Environment File
```bash
cd ~/Development/PowerUpSkills_Ghost
cp .env.example .env

# Edit .env file with your actual SFTP password
# Replace 'your_sftp_password_here' with: 7OHMmZbLsozST12HyRfkaNkK
```

### Initialize Git Repository
```bash
git init
git remote add origin https://github.com/douloumis/powerupskills.git
git add .gitignore .env.example
git commit -m "Initial commit: Security setup"
```

## Step 3: Theme Development Setup (20 minutes)

### Clone Starter Theme
```bash
# Clone TryGhost Starter as base
git clone https://github.com/TryGhost/Starter.git theme-development
cd theme-development

# Install dependencies
npm install

# Link theme to local Ghost
ln -s ~/Development/PowerUpSkills_Ghost/theme-development ~/Development/PowerUpSkills_Ghost/local-ghost/content/themes/powerupskills-brief
```

### Start Development
```bash
# Restart Ghost to recognize new theme
cd ~/Development/PowerUpSkills_Ghost/local-ghost
ghost restart

# Go to Ghost Admin and activate the theme
# Visit: http://localhost:2368/ghost/settings/design

# Start theme development
cd ~/Development/PowerUpSkills_Ghost/theme-development
npm run dev
```

**Development Server:** http://localhost:3000 (with live reload)

## Step 4: Verify Setup

✅ **Check these work:**
- Local Ghost: http://localhost:2368
- Ghost Admin: http://localhost:2368/ghost
- Development Server: http://localhost:3000
- Theme appears in Ghost Admin > Settings > Design

## Next Steps

1. Follow the detailed DEVELOPMENT_PLAN.md
2. Start with Phase 2: Theme Analysis & Planning
3. Begin implementing components based on Brief theme screenshots

## Troubleshooting

**Ghost won't start:**
```bash
cd ~/Development/PowerUpSkills_Ghost/local-ghost
ghost doctor
```

**Theme not appearing:**
```bash
# Check symlink
ls -la ~/Development/PowerUpSkills_Ghost/local-ghost/content/themes/

# Recreate symlink if needed
rm ~/Development/PowerUpSkills_Ghost/local-ghost/content/themes/powerupskills-brief
ln -s ~/Development/PowerUpSkills_Ghost/theme-development ~/Development/PowerUpSkills_Ghost/local-ghost/content/themes/powerupskills-brief

# Restart Ghost
ghost restart
```

**Port conflicts:**
- Ghost uses port 2368
- Development server uses port 3000
- Change ports in gulpfile.js if needed

## Daily Workflow

```bash
# Start Ghost
cd ~/Development/PowerUpSkills_Ghost/local-ghost
ghost start

# Start theme development (in new terminal)
cd ~/Development/PowerUpSkills_Ghost/theme-development
npm run dev

# Make changes to theme files
# Browser automatically reloads at http://localhost:3000
```