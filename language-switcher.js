function changeLanguage(lang) {
  const currentPath = window.location.pathname;
  const basePath = currentPath.substring(0, currentPath.lastIndexOf("/") + 1);

  if (lang === 'pt') {
    window.location.href = basePath + "index.html";
  } else if (lang === 'en') {
    window.location.href = basePath + "index-en.html";
  }
}

// Menu hamburger initializer (works after menu.html is injected via fetch)
// This avoids relying on <script> tags inside injected HTML, which do not execute with innerHTML
document.addEventListener('DOMContentLoaded', function () {
  function initTopazioMenu() {
    if (window.__topazioMenuInitialized) return;

    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobileNav');
    const overlay = document.getElementById('overlay');
    const header = document.querySelector('.sticky-header');

    if (!hamburger || !mobileNav || !overlay) {
      return; // menu not yet present
    }

    function toggleMobileMenu() {
      hamburger.classList.toggle('active');
      mobileNav.classList.toggle('active');
      overlay.classList.toggle('active');
      document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    }

    hamburger.addEventListener('click', toggleMobileMenu);
    overlay.addEventListener('click', toggleMobileMenu);

    // Close menu when clicking a link in mobile nav
    document.querySelectorAll('.mobile-nav a').forEach(function (link) {
      link.addEventListener('click', toggleMobileMenu);
    });

    // Header scroll effect (optional; keeps existing behavior)
    window.addEventListener('scroll', function () {
      if (!header) return;
      const currentScroll = window.pageYOffset || document.documentElement.scrollTop;
      if (currentScroll > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });

    // ESC closes menu
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileNav.classList.contains('active')) {
        toggleMobileMenu();
      }
    });

    // Close menu if resized to desktop
    window.addEventListener('resize', function () {
      if (window.innerWidth > 768 && mobileNav.classList.contains('active')) {
        toggleMobileMenu();
      }
    });

    window.__topazioMenuInitialized = true;
  }

  // Observe menu container for injected content, then initialize
  const menuContainer = document.getElementById('menu-container');
  if (menuContainer) {
    const observer = new MutationObserver(function () {
      // Ensure required elements exist before initializing
      if (
        menuContainer.querySelector('#hamburger') &&
        menuContainer.querySelector('#mobileNav') &&
        document.getElementById('overlay')
      ) {
        initTopazioMenu();
        observer.disconnect();
      }
    });
    observer.observe(menuContainer, { childList: true, subtree: true });

    // Try immediate init in case menu is already present
    setTimeout(initTopazioMenu, 0);
  }
});
