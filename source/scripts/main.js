// Main JavaScript entry point for Vite
import './styles/main.css';

// Theme toggle functionality
function initTheme() {
  const THEME_KEY = 'theme';
  const DARK_CLASS = 'dark';

  function setTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.classList.add(DARK_CLASS);
    } else {
      document.documentElement.classList.remove(DARK_CLASS);
    }
    localStorage.setItem(THEME_KEY, theme);
  }

  function toggleTheme() {
    const currentTheme = document.documentElement.classList.contains(DARK_CLASS) ? 'dark' : 'light';
    setTheme(currentTheme === 'dark' ? 'light' : 'dark');
  }

  // Set initial theme
  const savedTheme = localStorage.getItem(THEME_KEY);
  if (savedTheme) {
    setTheme(savedTheme);
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    setTheme('dark');
  }

  // Setup toggle button
  const toggleButton = document.getElementById('theme-toggle');
  if (toggleButton) {
    toggleButton.addEventListener('click', toggleTheme);
  }

  // Listen for system preference changes
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem(THEME_KEY)) {
      setTheme(e.matches ? 'dark' : 'light');
    }
  });
}

// Navigation functionality
function initNavigation() {
  // Sidebar toggle buttons
  document.querySelectorAll('.sidebar-nav__toggle').forEach((button) => {
    button.addEventListener('click', () => {
      const parentItem = button.closest('.sidebar-nav__item');
      const nestedList = parentItem.querySelector('.sidebar-nav__list--nested');
      const isExpanded = button.getAttribute('aria-expanded') === 'true';

      if (nestedList) {
        nestedList.classList.toggle('sidebar-nav__list--expanded');
        button.setAttribute('aria-expanded', String(!isExpanded));
      }
    });
  });

  // Mobile menu toggle
  const menuToggle = document.getElementById('mobile-menu-toggle');
  const sidebar = document.querySelector('[data-sidebar]');

  if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      sidebar.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(!isExpanded));
    });
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNavigation();
  });
} else {
  initTheme();
  initNavigation();
}
