const gulp = require('gulp');
const postcss = require('gulp-postcss');
const terser = require('gulp-terser');
const zip = require('gulp-zip');
const concat = require('gulp-concat');
const rename = require('gulp-rename');
const sourcemaps = require('gulp-sourcemaps');
const gulpif = require('gulp-if');
const imagemin = require('gulp-imagemin');
const browserSync = require('browser-sync').create();
require('dotenv').config({ path: '../.env' });

const isProduction = process.env.NODE_ENV === 'production';
const themeName = process.env.THEME_NAME || 'powerupskills-brief';

// Paths configuration
const paths = {
  css: {
    src: 'assets/css/main.css',
    watch: 'assets/css/**/*.css',
    dest: 'assets/built/'
  },
  js: {
    src: [
      'node_modules/alpinejs/dist/cdn.min.js',
      'assets/js/main.js',
      'assets/js/components/*.js'
    ],
    watch: 'assets/js/**/*.js',
    dest: 'assets/built/'
  },
  images: {
    src: 'assets/images/**/*',
    dest: 'assets/built/images/'
  },
  templates: {
    watch: ['**/*.hbs', 'partials/**/*.hbs']
  },
  zip: {
    src: [
      '**/*',
      '!node_modules/**',
      '!assets/css/**',
      '!assets/js/**',
      '!assets/images/**',
      '!scripts/**',
      '!gulpfile.js',
      '!package*.json',
      '!*.zip',
      '!*.log',
      '!.git/**'
    ],
    dest: '../'
  }
};

// PostCSS plugins
const postcssPlugins = [
  require('postcss-import'),
  require('tailwindcss'),
  require('autoprefixer'),
  ...(isProduction ? [require('cssnano')({ preset: 'default' })] : [])
];

// CSS processing task
gulp.task('css', () => {
  return gulp.src(paths.css.src)
    .pipe(gulpif(!isProduction, sourcemaps.init()))
    .pipe(postcss(postcssPlugins))
    .pipe(rename('main.min.css'))
    .pipe(gulpif(!isProduction, sourcemaps.write('.')))
    .pipe(gulp.dest(paths.css.dest))
    .pipe(browserSync.stream());
});

// JavaScript processing task
gulp.task('js', () => {
  return gulp.src(paths.js.src)
    .pipe(gulpif(!isProduction, sourcemaps.init()))
    .pipe(concat('main.min.js'))
    .pipe(gulpif(isProduction, terser({
      compress: {
        drop_console: true
      }
    })))
    .pipe(gulpif(!isProduction, sourcemaps.write('.')))
    .pipe(gulp.dest(paths.js.dest))
    .pipe(browserSync.stream());
});

// Image optimization task
gulp.task('images', () => {
  return gulp.src(paths.images.src)
    .pipe(gulpif(isProduction, imagemin([
      imagemin.gifsicle({ interlaced: true }),
      imagemin.mozjpeg({ quality: 85, progressive: true }),
      imagemin.optipng({ optimizationLevel: 5 }),
      imagemin.svgo({
        plugins: [
          { removeViewBox: false },
          { cleanupIDs: false }
        ]
      })
    ])))
    .pipe(gulp.dest(paths.images.dest));
});

// Browser sync task
gulp.task('serve', () => {
  const ghostUrl = process.env.GHOST_LOCAL_URL || 'http://localhost:2368';
  const syncPort = process.env.BROWSER_SYNC_PORT || 3000;

  browserSync.init({
    proxy: ghostUrl,
    port: syncPort,
    ui: {
      port: syncPort + 1
    },
    files: paths.templates.watch,
    open: true,
    notify: false,
    ghostMode: {
      clicks: false,
      forms: false,
      scroll: false
    }
  });
});

// Watch task
gulp.task('watch', gulp.series('css', 'js', 'serve', () => {
  gulp.watch(paths.css.watch, gulp.series('css'));
  gulp.watch(paths.js.watch, gulp.series('js'));
  gulp.watch(paths.templates.watch).on('change', browserSync.reload);
}));

// Build task
gulp.task('build', gulp.parallel('css', 'js', 'images'));

// Clean task
gulp.task('clean', () => {
  const del = require('del');
  return del(['assets/built/**', '*.zip']);
});

// Zip task for theme distribution
gulp.task('zip', gulp.series('build', () => {
  return gulp.src(paths.zip.src)
    .pipe(zip(`${themeName}.zip`))
    .pipe(gulp.dest(paths.zip.dest));
}));

// Default task
gulp.task('default', gulp.series('build', 'watch'));

// Production build
gulp.task('prod', gulp.series('clean', 'build'));

module.exports = gulp;