// Favorites and theme management

window.getFavorites = function() {
  return JSON.parse(localStorage.getItem('favorites') || '[]');
};

window.toggleFavorite = function(id) {
  const favs = window.getFavorites();
  const index = favs.indexOf(id);
  if (index > -1) {
    favs.splice(index, 1);
  } else {
    favs.push(id);
  }
  localStorage.setItem('favorites', JSON.stringify(favs));
  window.updateFavoriteButtons();
  window.updateFavoritesBadge();
  window.dispatchEvent(new CustomEvent('favoritesUpdated'));
};

window.updateFavoriteButtons = function() {
  document.querySelectorAll('.recipe-card-favorite').forEach(btn => {
    const id = parseInt(btn.dataset.id);
    if (id) {
      const isFav = window.getFavorites().includes(id);
      btn.classList.toggle('active', isFav);
      btn.textContent = isFav ? '♥' : '♡';
    }
  });
};

window.updateFavoritesBadge = function() {
  const badge = document.querySelector('.favorites-badge');
  if (!badge) return;
  const count = window.getFavorites().length;
  badge.textContent = count;
  badge.classList.toggle('visible', count > 0);
};

function initFavorites() {
  window.updateFavoritesBadge();
  window.updateFavoriteButtons();
  window.addEventListener('favoritesUpdated', () => {
    window.updateFavoriteButtons();
    window.updateFavoritesBadge();
  });
}

// Theme management
function initTheme() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.documentElement.classList.add('dark');
  }
  const toggle = document.querySelector('.theme-toggle');
  if (toggle) {
    updateThemeIcon();
    toggle.addEventListener('click', toggleTheme);
  }
}

function toggleTheme() {
  document.documentElement.classList.toggle('dark');
  const isDark = document.documentElement.classList.contains('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  updateThemeIcon();
}

function updateThemeIcon() {
  const toggle = document.querySelector('.theme-toggle');
  if (!toggle) return;
  toggle.textContent = document.documentElement.classList.contains('dark') ? '☀️' : '🌙';
}

// Mobile menu
function initMobileMenu() {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const mobileNav = document.querySelector('.mobile-nav');
  const closeBtn = document.querySelector('.mobile-nav-close');
  if (!menuBtn || !mobileNav) return;
  menuBtn.addEventListener('click', () => {
    mobileNav.classList.add('open');
    document.body.style.overflow = 'hidden';
  });
  if (closeBtn) closeBtn.addEventListener('click', closeMobileMenu);
  mobileNav.addEventListener('click', (e) => {
    if (e.target === mobileNav) closeMobileMenu();
  });
}

function closeMobileMenu() {
  const mobileNav = document.querySelector('.mobile-nav');
  if (mobileNav) {
    mobileNav.classList.remove('open');
    document.body.style.overflow = '';
  }
}

// Init all common functionality
document.addEventListener('DOMContentLoaded', () => {
  initFavorites();
  initTheme();
  initMobileMenu();
});