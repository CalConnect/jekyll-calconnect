/**
 * Navigation behavior - Sidebar toggle and mobile menu
 */

(function() {
  'use strict';

  function initSidebar() {
    // Sidebar toggle buttons
    const toggleButtons = document.querySelectorAll('.sidebar-nav__toggle');

    toggleButtons.forEach(function(button) {
      button.addEventListener('click', function() {
        const parentItem = button.closest('.sidebar-nav__item');
        const nestedList = parentItem.querySelector('.sidebar-nav__list--nested');
        const isExpanded = button.getAttribute('aria-expanded') === 'true';

        if (nestedList) {
          nestedList.classList.toggle('sidebar-nav__list--expanded');
          button.setAttribute('aria-expanded', String(!isExpanded));
        }
      });
    });

    // Expand active items on page load
    const activeItems = document.querySelectorAll('.sidebar-nav__item--active');
    activeItems.forEach(function(item) {
      const nestedList = item.querySelector('.sidebar-nav__list--nested');
      const toggleButton = item.querySelector('.sidebar-nav__toggle');

      if (nestedList) {
        nestedList.classList.add('sidebar-nav__list--expanded');
      }
      if (toggleButton) {
        toggleButton.setAttribute('aria-expanded', 'true');
      }
    });
  }

  function initMobileMenu() {
    const menuToggle = document.getElementById('mobile-menu-toggle');
    const sidebar = document.querySelector('[data-sidebar]');

    if (menuToggle && sidebar) {
      menuToggle.addEventListener('click', function() {
        const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
        sidebar.classList.toggle('is-open');
        menuToggle.setAttribute('aria-expanded', String(!isExpanded));
      });

      // Close menu when clicking outside
      document.addEventListener('click', function(e) {
        if (sidebar.classList.contains('is-open') &&
            !sidebar.contains(e.target) &&
            !menuToggle.contains(e.target)) {
          sidebar.classList.remove('is-open');
          menuToggle.setAttribute('aria-expanded', 'false');
        }
      });
    }
  }

  function initSmoothScroll() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
      anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      });
    });
  }

  function init() {
    initSidebar();
    initMobileMenu();
    initSmoothScroll();
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
