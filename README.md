# PowerUpSkills Ghost Theme

A modern, responsive Ghost theme inspired by the Brief newsletter design. Built for design and development content with a focus on newsletter subscriptions and clean typography.

![PowerUpSkills Theme Preview](https://img.shields.io/badge/Ghost-v6.0+-blue?style=flat-square&logo=ghost)
![Node.js](https://img.shields.io/badge/Node.js-22.x-green?style=flat-square&logo=node.js)
![License](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)

## 🎯 Project Overview

PowerUpSkills is a Ghost theme that replicates the clean, modern design of the Brief newsletter theme. It's specifically designed for:

- **Design & Development Content**: Optimized for technical articles and tutorials
- **Newsletter Focus**: Built-in newsletter signup forms and member management
- **Performance**: Fast loading with optimized assets and lazy loading
- **SEO Optimized**: Comprehensive meta tags, structured data, and Open Graph support
- **Mobile First**: Responsive design that works perfectly on all devices

### Key Features

- ✅ **Brief Theme Visual Replica**: Close visual approximation of the original Brief design
- ✅ **Newsletter Integration**: Ghost Members API integration for subscriptions
- ✅ **Interactive Components**: Mobile navigation, search, and dynamic forms
- ✅ **Modern Build System**: Gulp + PostCSS + Tailwind CSS + Alpine.js
- ✅ **Automated Deployment**: SFTP deployment to PikaPods with backup system
- ✅ **Development Workflow**: Live reload, asset optimization, and theme validation

## 🚀 Quick Start

### Prerequisites

- **Node.js 22.x LTS** (recommended for macOS M1)
- **Ghost CLI** for local development
- **Git** for version control
- **PikaPods Ghost Instance** (or any Ghost v6.0+ hosting)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/douloumis/powerupskills.git
   cd powerupskills
   ```

2. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your actual credentials
   ```

3. **Install dependencies**
   ```bash
   cd theme-development
   npm install
   ```

4. **Start development**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   - Development server: http://localhost:3000 (with live reload)
   - Local Ghost: http://localhost:2368

## 📋 Environment Configuration

### Required Environment Variables

Copy `.env.example` to `.env` and configure the following:

#### PikaPods SFTP Credentials
```env
SFTP_HOST=your-pikapods-host.pikapod.net
SFTP_USER=your_sftp_username
SFTP_PASSWORD=your_sftp_password
```

#### Ghost Configuration
```env
GHOST_LOCAL_URL=http://localhost:2368
GHOST_PROD_URL=https://your-domain.com
GHOST_CONTENT_API_KEY=your_content_api_key  # Optional for search
```

#### Theme Settings
```env
THEME_NAME=powerupskills-brief
THEME_DISPLAY_NAME=PowerUpSkills Brief
```

### Optional Integrations

- **Google Analytics**: Set `GA_TRACKING_ID`
- **Newsletter Services**: Configure Mailgun or ConvertKit
- **Error Tracking**: Set up Sentry with `SENTRY_DSN`

## 🛠 Development Workflow

### Local Ghost Setup

1. **Install Ghost CLI**
   ```bash
   npm install -g ghost-cli@latest
   ```

2. **Create local Ghost instance**
   ```bash
   mkdir local-ghost
   cd local-ghost
   ghost install local --development
   ghost start
   ```

3. **Link theme to Ghost**
   ```bash
   ln -s /path/to/powerupskills/theme-development /path/to/local-ghost/content/themes/powerupskills-brief
   ghost restart
   ```

4. **Activate theme**
   - Go to http://localhost:2368/ghost
   - Navigate to Settings → Design
   - Select "PowerUpSkills Brief" theme

### Development Commands

```bash
# Start development with live reload
npm run dev

# Build for production
npm run build

# Validate theme compatibility
npm run test

# Create theme zip file
npm run zip

# Deploy to staging
npm run deploy:staging

# Deploy to production
npm run deploy:prod

# Create backup
npm run backup

# Clean build artifacts
npm run clean
```

### Build System

The theme uses a modern build system with:

- **Gulp**: Task runner for asset processing
- **PostCSS**: CSS processing with Tailwind CSS
- **Tailwind CSS**: Utility-first CSS framework
- **Alpine.js**: Lightweight JavaScript framework
- **Browser Sync**: Live reload development server
- **Image Optimization**: Automatic image compression
- **gscan**: Ghost theme validation

## 🎨 Theme Customization

### Design System

The theme implements a comprehensive design system based on the Brief theme:

#### Colors
```css
--color-primary: #0e63f3;        /* Primary blue */
--color-text: #1a1a1a;           /* Main text */
--color-text-light: #6b7280;     /* Secondary text */
--gradient-primary: linear-gradient(135deg, #0e63f3 0%, #8b5cf6 100%);
```

#### Typography
- **Primary Font**: Geist (loaded from Google Fonts)
- **Monospace Font**: Geist Mono
- **Responsive Typography**: Fluid scaling with clamp()

#### Components
- Header with sticky navigation
- Hero section with gradient text
- Newsletter signup forms
- Post cards with badges
- Mobile-responsive design

### Customizing Components

1. **CSS Modifications**: Edit `assets/css/main.css`
2. **Template Changes**: Modify `.hbs` files in root and `partials/`
3. **JavaScript Features**: Update `assets/js/main.js`
4. **Build Configuration**: Adjust `gulpfile.js` and `tailwind.config.js`

## 🚀 Deployment

### Automated Deployment to PikaPods

The theme includes automated SFTP deployment scripts:

1. **Configure environment**
   ```bash
   # Ensure .env has correct SFTP credentials
   SFTP_HOST=your-host.pikapod.net
   SFTP_USER=your_username
   SFTP_PASSWORD=your_password
   ```

2. **Deploy to production**
   ```bash
   npm run deploy:prod
   ```

3. **Restart PikaPods instance**
   - Go to PikaPods dashboard
   - Restart your Ghost instance

4. **Verify deployment**
   - Check your live site
   - Activate theme in Ghost Admin if needed

### Manual Deployment

1. **Build theme**
   ```bash
   npm run build
   npm run zip
   ```

2. **Upload to Ghost**
   - Go to Ghost Admin → Settings → Design
   - Click "Upload theme"
   - Select the generated `.zip` file

### Deployment Features

- ✅ **Automatic Backup**: Creates backup before deployment
- ✅ **Error Handling**: Comprehensive error reporting
- ✅ **Verification**: Post-deployment validation
- ✅ **Rollback Support**: Easy restoration from backups
- ✅ **Dry Run Mode**: Test deployment without changes

## 📁 Project Structure

```
powerupskills/
├── README.md                    # This file
├── .env.example                 # Environment variables template
├── .gitignore                   # Git ignore rules
├── DEVELOPMENT_PLAN.md          # Detailed development plan
├── AUTONOMOUS_CAPABILITIES.md   # AI capabilities documentation
├── COMPLETE_PIPELINE.md         # Pipeline overview
├── QUICK_START.md              # Quick setup guide
│
└── theme-development/           # Main theme directory
    ├── package.json            # Dependencies and scripts
    ├── gulpfile.js             # Build system configuration
    ├── tailwind.config.js      # Tailwind CSS configuration
    ├── postcss.config.js       # PostCSS configuration
    │
    ├── default.hbs             # Base template
    ├── index.hbs               # Homepage template
    ├── post.hbs                # Article template
    ├── page.hbs                # Static page template
    ├── author.hbs              # Author page template
    ├── tag.hbs                 # Tag page template
    │
    ├── assets/
    │   ├── css/
    │   │   └── main.css        # Main stylesheet
    │   ├── js/
    │   │   └── main.js         # Main JavaScript
    │   └── images/             # Theme images
    │
    ├── partials/
    │   ├── header.hbs          # Site header
    │   ├── footer.hbs          # Site footer
    │   ├── newsletter-signup.hbs # Newsletter form
    │   ├── post-card.hbs       # Article card
    │   ├── social-proof.hbs    # Social proof section
    │   └── components/         # Additional components
    │
    └── scripts/
        ├── deploy.js           # Deployment automation
        └── backup.js           # Backup utilities
```

## 🧪 Testing & Quality Assurance

### Theme Validation

```bash
# Validate Ghost theme compatibility
npm run test

# Check for Ghost-specific issues
npx gscan .

# Lint CSS
npm run lint:css

# Lint JavaScript
npm run lint:js

# Format code
npm run format
```

### Browser Testing

The theme is tested and optimized for:

- ✅ **Chrome** (latest)
- ✅ **Firefox** (latest)
- ✅ **Safari** (latest)
- ✅ **Edge** (latest)
- ✅ **Mobile Safari** (iOS)
- ✅ **Chrome Mobile** (Android)

### Performance Metrics

Target performance benchmarks:

- **Page Load Speed**: < 3 seconds
- **Lighthouse Score**: > 90
- **Core Web Vitals**: All green
- **Mobile Performance**: Optimized for mobile-first

## 🔧 Troubleshooting

### Common Issues

#### Theme Not Appearing in Ghost Admin

1. Check theme is properly linked/uploaded
2. Restart Ghost instance: `ghost restart`
3. Verify theme structure with `npm run test`

#### Build Errors

1. Clear node_modules: `rm -rf node_modules && npm install`
2. Clear build cache: `npm run clean`
3. Check Node.js version: `node --version` (should be 22.x)

#### Deployment Failures

1. Verify SFTP credentials in `.env`
2. Check PikaPods instance is running
3. Test connection: `npm run deploy:prod --dry-run`

#### Live Reload Not Working

1. Check ports 2368 and 3000 are available
2. Restart development server: `npm run dev`
3. Clear browser cache

### Getting Help

- **Issues**: [GitHub Issues](https://github.com/douloumis/powerupskills/issues)
- **Documentation**: Check the `/docs` folder for detailed guides
- **Ghost Documentation**: [Ghost Theme Development](https://ghost.org/docs/themes/)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Brief Theme**: Original design inspiration
- **Ghost**: Excellent blogging platform
- **TryGhost**: Ghost starter theme foundation
- **Tailwind CSS**: Utility-first CSS framework
- **Alpine.js**: Lightweight JavaScript framework

## 🚀 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📞 Support

For support and questions:

- **Email**: jaydee.powerupskills@gmail.com
- **Website**: [PowerUpSkills.dev](https://powerupskills.dev)
- **GitHub**: [PowerUpSkills](https://github.com/douloumis/powerupskills)

---

**Built with ❤️ for the design and development community**