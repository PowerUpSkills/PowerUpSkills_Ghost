/**
 * PowerUpSkills Brief Theme - Main JavaScript
 * Built with Alpine.js for reactive components
 */

// Initialize Alpine.js components
document.addEventListener('alpine:init', () => {

  // Mobile Navigation Component
  Alpine.data('mobileNav', () => ({
    isOpen: false,

    toggle() {
      this.isOpen = !this.isOpen;
      document.body.style.overflow = this.isOpen ? 'hidden' : '';
    },

    close() {
      this.isOpen = false;
      document.body.style.overflow = '';
    }
  }));

  // Newsletter Signup Component
  Alpine.data('newsletter', () => ({
    email: '',
    isLoading: false,
    message: '',
    messageType: '', // 'success' or 'error'

    async submit() {
      if (!this.email || !this.isValidEmail(this.email)) {
        this.showMessage('Please enter a valid email address.', 'error');
        return;
      }

      this.isLoading = true;
      this.message = '';

      try {
        // Ghost Members API integration
        const response = await fetch('/members/api/send-magic-link/', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email: this.email,
            emailType: 'subscribe'
          })
        });

        if (response.ok) {
          this.showMessage('Great! Check your inbox and click the link.', 'success');
          this.email = '';
        } else {
          throw new Error('Subscription failed');
        }
      } catch (error) {
        this.showMessage('Sorry, something went wrong. Please try again.', 'error');
      } finally {
        this.isLoading = false;
      }
    },

    showMessage(text, type) {
      this.message = text;
      this.messageType = type;

      // Auto-hide message after 5 seconds
      setTimeout(() => {
        this.message = '';
        this.messageType = '';
      }, 5000);
    },

    isValidEmail(email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    }
  }));

  // Search Component
  Alpine.data('search', () => ({
    query: '',
    isOpen: false,
    results: [],
    isLoading: false,

    async performSearch() {
      if (this.query.length < 2) {
        this.results = [];
        return;
      }

      this.isLoading = true;

      try {
        // Ghost Content API search
        const response = await fetch(`/ghost/api/v3/content/posts/?key=${window.ghostApiKey}&filter=title:~'${this.query}'+excerpt:~'${this.query}'&limit=5`);
        const data = await response.json();

        this.results = data.posts || [];
      } catch (error) {
        console.error('Search failed:', error);
        this.results = [];
      } finally {
        this.isLoading = false;
      }
    },

    openSearch() {
      this.isOpen = true;
      this.$nextTick(() => {
        this.$refs.searchInput.focus();
      });
    },

    closeSearch() {
      this.isOpen = false;
      this.query = '';
      this.results = [];
    }
  }));

  // Theme Toggle Component (for future dark mode)
  Alpine.data('themeToggle', () => ({
    isDark: false,

    init() {
      this.isDark = localStorage.getItem('theme') === 'dark' ||
        (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
      this.updateTheme();
    },

    toggle() {
      this.isDark = !this.isDark;
      this.updateTheme();
      localStorage.setItem('theme', this.isDark ? 'dark' : 'light');
    },

    updateTheme() {
      document.documentElement.classList.toggle('dark', this.isDark);
    }
  }));

  // Scroll Progress Component
  Alpine.data('scrollProgress', () => ({
    progress: 0,

    init() {
      this.updateProgress();
      window.addEventListener('scroll', () => this.updateProgress());
    },

    updateProgress() {
      const scrollTop = window.pageYOffset;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      this.progress = (scrollTop / docHeight) * 100;
    }
  }));

  // Lazy Loading Component
  Alpine.data('lazyLoad', () => ({
    isVisible: false,

    init() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.isVisible = true;
            observer.unobserve(entry.target);
          }
        });
      }, {
        threshold: 0.1,
        rootMargin: '50px'
      });

      observer.observe(this.$el);
    }
  }));
});

// Utility Functions
const Utils = {
  // Smooth scroll to element
  scrollTo(elementId, offset = 0) {
    const element = document.getElementById(elementId);
    if (element) {
      const top = element.offsetTop - offset;
      window.scrollTo({
        top: top,
        behavior: 'smooth'
      });
    }
  },

  // Format date
  formatDate(dateString, options = {}) {
    const date = new Date(dateString);
    const defaultOptions = {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    };
    return date.toLocaleDateString('en-US', { ...defaultOptions, ...options });
  },

  // Calculate reading time
  calculateReadingTime(text) {
    const wordsPerMinute = 200;
    const words = text.trim().split(/\s+/).length;
    const minutes = Math.ceil(words / wordsPerMinute);
    return `${minutes} min read`;
  },

  // Debounce function
  debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  },

  // Copy to clipboard
  async copyToClipboard(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      // Fallback for older browsers
      const textArea = document.createElement('textarea');
      textArea.value = text;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      return true;
    }
  }
};

// Global event listeners
document.addEventListener('DOMContentLoaded', () => {
  // Initialize smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const targetId = this.getAttribute('href').substring(1);
      Utils.scrollTo(targetId, 80); // 80px offset for sticky header
    });
  });

  // Initialize external link handling
  document.querySelectorAll('a[href^="http"]').forEach(link => {
    if (!link.hostname.includes(window.location.hostname)) {
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    }
  });

  // Initialize reading time calculation for posts
  document.querySelectorAll('.post-content').forEach(post => {
    const readingTimeElement = post.querySelector('.reading-time');
    if (readingTimeElement && !readingTimeElement.textContent) {
      const text = post.textContent || post.innerText;
      readingTimeElement.textContent = Utils.calculateReadingTime(text);
    }
  });

  // Initialize copy code functionality
  document.querySelectorAll('pre code').forEach(codeBlock => {
    const button = document.createElement('button');
    button.className = 'copy-code-btn';
    button.textContent = 'Copy';
    button.addEventListener('click', async () => {
      const success = await Utils.copyToClipboard(codeBlock.textContent);
      if (success) {
        button.textContent = 'Copied!';
        setTimeout(() => {
          button.textContent = 'Copy';
        }, 2000);
      }
    });

    const pre = codeBlock.parentElement;
    pre.style.position = 'relative';
    pre.appendChild(button);
  });
});

// Performance optimization
if ('requestIdleCallback' in window) {
  requestIdleCallback(() => {
    // Initialize non-critical features when browser is idle
    console.log('PowerUpSkills Brief Theme loaded successfully');
  });
}

// Export utilities for global access
window.ThemeUtils = Utils;