// ================================================
// OHEO RECOVERY VERIFICATION SYSTEM - JAVASCRIPT
// ================================================

// ===== UTILITIES =====

/**
 * Generate recovery ID
 */
function generateRecoveryId() {
  const now = new Date();
  const yy = String(now.getFullYear()).slice(-2); // Last 2 digits of year
  const mm = String(now.getMonth() + 1).padStart(2, '0'); // Month with leading zero
  
  // Get or initialize recovery counter for this month
  const monthKey = `recovery-count-${yy}${mm}`;
  let recoveryNumber = parseInt(localStorage.getItem(monthKey) || '0') + 1;
  localStorage.setItem(monthKey, recoveryNumber);
  
  const number = String(recoveryNumber).padStart(3, '0');
  return `OHR-${yy}${mm}${number}`;
}

/**
 * Format date
 */
function formatDate(date) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
}

/**
 * Debounce function for scroll events
 */
function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// ===== SCROLL REVEAL ANIMATION =====

const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all scroll-reveal elements
document.querySelectorAll('.scroll-reveal').forEach((element) => {
  observer.observe(element);
});

// ===== COUNTER ANIMATION =====

/**
 * Animate counter numbers
 */
function animateCounter(element, target) {
  const duration = 2000; // 2 seconds
  const start = 0;
  const increment = target / (duration / 16); // 60fps
  let current = start;

  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      element.textContent = Math.floor(target).toLocaleString();
      clearInterval(timer);
    } else {
      element.textContent = Math.floor(current).toLocaleString();
    }
  }, 16); // ~60fps
}

/**
 * Initialize counters when visible
 */
function initializeCounters() {
  const statNumbers = document.querySelectorAll('.stat-number[data-target]');
  let countersStarted = false;

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && !countersStarted) {
        countersStarted = true;
        statNumbers.forEach((element) => {
          const target = parseInt(element.getAttribute('data-target'));
          animateCounter(element, target);
        });
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  const statsSection = document.querySelector('.stats');
  if (statsSection) {
    counterObserver.observe(statsSection);
  }
}

// ===== RECOVERY ID GENERATION =====

/**
 * Set recovery ID on page load
 */
function setRecoveryId() {
  const recoveryId = generateRecoveryId();
  
  // Set all recovery ID elements
  const recoveryIdElements = document.querySelectorAll('[id$="-recovery-id"], [id$="-id"]');
  recoveryIdElements.forEach((element) => {
    if (element.id === 'recovery-id' || element.id === 'badge-id' || element.id === 'footer-recovery-id') {
      element.textContent = recoveryId;
    }
  });
}

/**
 * Set recovery date
 */
function setRecoveryDate() {
  const recoveryDateElement = document.getElementById('recovery-date');
  if (recoveryDateElement) {
    recoveryDateElement.textContent = formatDate(new Date());
  }
}

// ===== SMOOTH SCROLL =====

/**
 * Smooth scroll to anchors
 */
function initializeSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      
      // Skip if href is just "#"
      if (href === '#') {
        return;
      }

      e.preventDefault();
      const target = document.querySelector(href);
      
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

// ===== ACTIVE NAV LINK =====

/**
 * Update active nav link on scroll
 */
function updateActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav a[href^="#"]');

  const updateNav = () => {
    let current = '';
    
    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      if (scrollY >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.getAttribute('href').includes(current)) {
        link.style.borderBottomColor = 'var(--color-primary)';
      } else {
        link.style.borderBottomColor = 'transparent';
      }
    });
  };

  window.addEventListener('scroll', debounce(updateNav, 50));
}

// ===== IMAGE MODAL =====

/**
 * Add click handlers to images for modal view
 */
function initializeImageModal() {
  const comparisonItems = document.querySelectorAll('.comparison-item img');
  
  comparisonItems.forEach((img) => {
    img.style.cursor = 'pointer';
    img.addEventListener('click', function() {
      // Create modal
      const modal = document.createElement('div');
      modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 2000;
        cursor: pointer;
      `;
      
      const img_clone = document.createElement('img');
      img_clone.src = this.src;
      img_clone.style.cssText = `
        max-width: 90%;
        max-height: 90%;
        object-fit: contain;
      `;
      
      modal.appendChild(img_clone);
      document.body.appendChild(modal);
      
      // Close on click
      modal.addEventListener('click', () => {
        modal.remove();
      });
      
      // Close on escape
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
          modal.remove();
        }
      });
    });
  });
}

// ===== LAZY LOAD ANIMATION =====

/**
 * Add staggered animation to cards
 */
function initializeCardAnimations() {
  const cards = document.querySelectorAll('.card');
  cards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.1}s`;
  });
}

// ===== PARALLAX EFFECT =====

/**
 * Simple parallax effect for hero sections
 */
function initializeParallax() {
  window.addEventListener('scroll', () => {
    const heroBefore = document.querySelector('.hero::before');
    const heroAfter = document.querySelector('.hero::after');
    
    if (heroBefore || heroAfter) {
      const scrollY = window.scrollY;
      document.documentElement.style.setProperty('--scroll-y', scrollY + 'px');
    }
  });
}

// ===== PAGE INITIALIZATION =====

/**
 * Initialize all features on page load
 */
function initializePage() {
  // Set recovery information
  setRecoveryId();
  setRecoveryDate();
  
  // Initialize features
  initializeCounters();
  initializeSmoothScroll();
  updateActiveNavLink();
  initializeImageModal();
  initializeCardAnimations();
  initializeParallax();
  
  // Log initialization
  console.log('✓ Oheo Recovery Verification System initialized');
}

// ===== EVENT LISTENERS =====

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializePage);
} else {
  initializePage();
}

// Handle window resize
window.addEventListener('resize', debounce(() => {
  console.log('Window resized');
}, 250));

// Log page visibility
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    console.log('Page hidden');
  } else {
    console.log('Page visible');
  }
});

// ===== KEYBOARD SHORTCUTS =====

/**
 * Keyboard shortcuts
 */
document.addEventListener('keydown', (e) => {
  // Ctrl/Cmd + Home: Go to top
  if ((e.ctrlKey || e.metaKey) && e.code === 'Home') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  
  // Ctrl/Cmd + End: Go to bottom
  if ((e.ctrlKey || e.metaKey) && e.code === 'End') {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  }
});

// ===== ACCESSIBILITY IMPROVEMENTS =====

/**
 * Improve focus indicators
 */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    document.body.classList.add('keyboard-nav');
  }
});

document.addEventListener('mousedown', () => {
  document.body.classList.remove('keyboard-nav');
});

// ===== PERFORMANCE MONITORING =====

/**
 * Log Core Web Vitals
 */
if ('PerformanceObserver' in window) {
  try {
    // Largest Contentful Paint
    const lcpObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1];
      console.log('LCP:', lastEntry.renderTime || lastEntry.loadTime);
    });
    lcpObserver.observe({ entryTypes: ['largest-contentful-paint'] });
  } catch (e) {
    console.log('LCP observer not supported');
  }

  try {
    // First Input Delay
    const fidObserver = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      entries.forEach((entry) => {
        console.log('FID:', entry.processingDuration);
      });
    });
    fidObserver.observe({ entryTypes: ['first-input'] });
  } catch (e) {
    console.log('FID observer not supported');
  }
}

// ===== EXPORT FOR TESTING =====
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    generateRecoveryId,
    formatDate,
    debounce,
    animateCounter,
    initializeCounters,
    setRecoveryId,
    setRecoveryDate,
    initializeSmoothScroll,
    updateActiveNavLink,
    initializeImageModal,
    initializeCardAnimations,
    initializeParallax,
    initializePage
  };
}
