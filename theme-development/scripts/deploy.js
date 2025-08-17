#!/usr/bin/env node

/**
 * PowerUpSkills Brief Theme - Deployment Script
 * Automated SFTP deployment to PikaPods Ghost instance
 */

const { Client } = require('ssh2-sftp-client');
const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: '../../.env' });

const sftp = new Client();

// Configuration
const config = {
  host: process.env.SFTP_HOST,
  port: parseInt(process.env.SFTP_PORT) || 22,
  username: process.env.SFTP_USER,
  password: process.env.SFTP_PASSWORD,
  readyTimeout: parseInt(process.env.DEPLOY_TIMEOUT) || 30000,
  retries: 3
};

const paths = {
  local: path.resolve(__dirname, '..'),
  remote: process.env.REMOTE_THEME_PATH || '/data/content/themes/powerupskills-brief',
  backup: process.env.BACKUP_ENABLED === 'true'
};

// Deployment environment
const environment = process.argv[2] || 'production';
const isDryRun = process.argv.includes('--dry-run');

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function logStep(step, message) {
  log(`${step} ${message}`, 'cyan');
}

function logSuccess(message) {
  log(`✅ ${message}`, 'green');
}

function logError(message) {
  log(`❌ ${message}`, 'red');
}

function logWarning(message) {
  log(`⚠️  ${message}`, 'yellow');
}

// Validate configuration
function validateConfig() {
  const required = ['SFTP_HOST', 'SFTP_USER', 'SFTP_PASSWORD'];
  const missing = required.filter(key => !process.env[key]);

  if (missing.length > 0) {
    logError(`Missing required environment variables: ${missing.join(', ')}`);
    logError('Please check your .env file');
    process.exit(1);
  }

  if (!fs.existsSync(paths.local)) {
    logError(`Local theme directory not found: ${paths.local}`);
    process.exit(1);
  }

  logSuccess('Configuration validated');
}

// Create backup of existing theme
async function createBackup() {
  if (!paths.backup) {
    log('Backup disabled, skipping...', 'yellow');
    return;
  }

  logStep('📦', 'Creating backup of existing theme...');

  try {
    const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
    const backupPath = `${paths.remote}-backup-${timestamp}`;

    // Check if remote theme exists
    const exists = await sftp.exists(paths.remote);
    if (exists) {
      await sftp.rename(paths.remote, backupPath);
      logSuccess(`Backup created: ${backupPath}`);
    } else {
      log('No existing theme found, skipping backup', 'yellow');
    }
  } catch (error) {
    logWarning(`Backup failed: ${error.message}`);
    log('Continuing with deployment...', 'yellow');
  }
}

// Upload theme files
async function uploadTheme() {
  logStep('🚀', 'Uploading theme files...');

  if (isDryRun) {
    log('DRY RUN: Would upload theme files', 'yellow');
    return;
  }

  try {
    // Ensure remote directory exists
    await sftp.mkdir(paths.remote, true);

    // Upload theme files with exclusions
    await sftp.uploadDir(paths.local, paths.remote, {
      filter: (itemPath, isDirectory) => {
        const relativePath = path.relative(paths.local, itemPath);

        // Exclude patterns
        const excludePatterns = [
          'node_modules',
          '.git',
          '.env',
          'scripts',
          'gulpfile.js',
          'package-lock.json',
          'package.json',
          'tailwind.config.js',
          'postcss.config.js',
          '*.zip',
          '*.log',
          '.DS_Store',
          'Thumbs.db',
          'assets/css',
          'assets/js',
          '*.map'
        ];

        // Check if path matches any exclude pattern
        const shouldExclude = excludePatterns.some(pattern => {
          if (pattern.includes('*')) {
            const regex = new RegExp(pattern.replace(/\*/g, '.*'));
            return regex.test(relativePath);
          }
          return relativePath.includes(pattern);
        });

        if (shouldExclude) {
          log(`Excluding: ${relativePath}`, 'yellow');
          return false;
        }

        return true;
      }
    });

    logSuccess('Theme files uploaded successfully');
  } catch (error) {
    logError(`Upload failed: ${error.message}`);
    throw error;
  }
}

// Verify deployment
async function verifyDeployment() {
  logStep('🔍', 'Verifying deployment...');

  try {
    // Check if package.json exists (indicates successful upload)
    const packageExists = await sftp.exists(`${paths.remote}/package.json`);
    if (!packageExists) {
      throw new Error('package.json not found in remote directory');
    }

    // Check if built assets exist
    const builtAssetsExist = await sftp.exists(`${paths.remote}/assets/built`);
    if (!builtAssetsExist) {
      logWarning('Built assets directory not found - make sure to run "npm run build" before deployment');
    }

    // Check if main template exists
    const defaultTemplateExists = await sftp.exists(`${paths.remote}/default.hbs`);
    if (!defaultTemplateExists) {
      throw new Error('default.hbs template not found');
    }

    logSuccess('Deployment verification passed');
  } catch (error) {
    logError(`Verification failed: ${error.message}`);
    throw error;
  }
}

// Main deployment function
async function deploy() {
  log(`\n${colors.bright}🚀 PowerUpSkills Brief Theme Deployment${colors.reset}`);
  log(`Environment: ${environment}`);
  log(`Target: ${config.host}${paths.remote}`);

  if (isDryRun) {
    log('DRY RUN MODE - No actual changes will be made', 'yellow');
  }

  log('\n');

  try {
    // Validate configuration
    validateConfig();

    // Connect to SFTP server
    logStep('🔌', 'Connecting to SFTP server...');
    await sftp.connect(config);
    logSuccess(`Connected to ${config.host}`);

    // Create backup
    await createBackup();

    // Upload theme
    await uploadTheme();

    // Verify deployment
    await verifyDeployment();

    log('\n');
    logSuccess('🎉 Deployment completed successfully!');
    log('\n');
    log('Next steps:', 'cyan');
    log('1. Restart your PikaPods instance from the dashboard', 'blue');
    log('2. Go to Ghost Admin → Settings → Design', 'blue');
    log('3. Activate the PowerUpSkills Brief theme', 'blue');
    log('4. Verify the theme is working at https://powerupskills.dev', 'blue');

  } catch (error) {
    log('\n');
    logError('💥 Deployment failed!');
    logError(error.message);

    if (error.code) {
      logError(`Error code: ${error.code}`);
    }

    log('\n');
    log('Troubleshooting:', 'cyan');
    log('1. Check your SFTP credentials in .env file', 'blue');
    log('2. Ensure your PikaPods instance is running', 'blue');
    log('3. Verify network connectivity', 'blue');
    log('4. Check PikaPods SFTP access is enabled', 'blue');

    process.exit(1);
  } finally {
    // Close SFTP connection
    await sftp.end();
  }
}

// Handle process termination
process.on('SIGINT', async () => {
  log('\n');
  logWarning('Deployment interrupted by user');
  await sftp.end();
  process.exit(1);
});

process.on('unhandledRejection', async (reason, promise) => {
  logError('Unhandled Rejection at:', promise, 'reason:', reason);
  await sftp.end();
  process.exit(1);
});

// Run deployment
if (require.main === module) {
  deploy();
}

module.exports = { deploy, validateConfig };