// Components module - renders HTML blocks

const CATEGORIES = [
  { id: 'pasta', name: 'Паста', icon: '🍝' },
  { id: 'salad', name: 'Салаты', icon: '🥗' },
  { id: 'soup', name: 'Супы', icon: '🍜' },
  { id: 'dessert', name: 'Десерты', icon: '🍰' },
  { id: 'meat', name: 'Мясо', icon: '🥩' },
  { id: 'vegan', name: 'Веган', icon: '🌱' }
];

function getDifficultyLabel(d) {
  const map = { easy: 'Легко', medium: 'Средне', hard: 'Сложно' };
  return map[d] || d;
}

function getDifficultyClass(d) {
  return `difficulty-${d}`;
}

function isFav(id) {
  const favs = JSON.parse(localStorage.getItem('favorites') || '[]');
  return favs.includes(id);
}

function renderCard(recipe) {
  const fav = isFav(recipe.id);
  return `
    <article class="recipe-card" data-id="${recipe.id}">
      <a href="recipe.html?id=${recipe.id}" class="recipe-card-link">
        <div class="recipe-card-image">
          <img src="${recipe.image}" alt="${recipe.title}" loading="lazy">
          <button class="recipe-card-favorite ${fav ? 'active' : ''}"
                  data-id="${recipe.id}"
                  aria-label="${fav ? 'Убрать из избранного' : 'Добавить в избранное'}">
            ${fav ? '♥' : '♡'}
          </button>
        </div>
        <div class="recipe-card-content">
          <h3 class="recipe-card-title">${recipe.title}</h3>
          <p class="recipe-card-description">${recipe.description || ''}</p>
          <div class="recipe-card-meta">
            <span class="meta-item">⏱ ${recipe.time} мин</span>
            <span class="meta-item">👤 ${recipe.servings} порц.</span>
            <span class="meta-item ${getDifficultyClass(recipe.difficulty)}">
              📊 ${getDifficultyLabel(recipe.difficulty)}
            </span>
            <span class="recipe-card-views">👁 ${recipe.views || 0}</span>
          </div>
        </div>
      </a>
    </article>
  `;
}

function renderCategories() {
  return CATEGORIES.map(cat => `
    <a href="catalog.html?category=${cat.id}" class="category-card">
      <span class="category-icon">${cat.icon}</span>
      <span class="category-name">${cat.name}</span>
    </a>
  `).join('');
}

function renderRecipeOfDay(recipe) {
  if (!recipe) return '';
  return `
    <div class="recipe-of-day">
      <div class="recipe-of-day-image">
        <img src="${recipe.image}" alt="${recipe.title}">
        <span class="recipe-of-day-badge">🔥 Рецепт дня</span>
      </div>
      <div class="recipe-of-day-content">
        <h2 class="recipe-of-day-title">${recipe.title}</h2>
        <p class="recipe-of-day-description">${recipe.description || ''}</p>
        <div class="recipe-of-day-meta">
          <span class="meta-item">⏱ ${recipe.time} мин</span>
          <span class="meta-item">👤 ${recipe.servings} порц.</span>
          <span class="meta-item">🔥 ${recipe.calories} ккал</span>
        </div>
        <a href="recipe.html?id=${recipe.id}" class="recipe-of-day-link">
          Смотреть рецепт →
        </a>
      </div>
    </div>
  `;
}

function renderEmptyState(icon, title, text, linkText, linkHref) {
  return `
    <div class="empty-state">
      <div class="empty-state-icon">${icon}</div>
      <h3 class="empty-state-title">${title}</h3>
      <p class="empty-state-text">${text}</p>
      <a href="${linkHref}" class="btn-primary">${linkText}</a>
    </div>
  `;
}

function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, index * 50);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.recipe-card:not(.visible)').forEach(card => {
    observer.observe(card);
  });
}

// Favorite button clicks via event delegation
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.recipe-card-favorite');
  if (!btn) return;
  e.preventDefault();
  e.stopPropagation();
  const id = parseInt(btn.dataset.id);
  if (id && window.toggleFavorite) window.toggleFavorite(id);
});