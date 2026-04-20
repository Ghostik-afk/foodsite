// Recipe page module

async function loadRecipe() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get('id');

  if (!id) {
    showNotFound();
    return;
  }

  await DATA.load();
  const recipe = DATA.getById(id);
  if (!recipe) {
    showNotFound();
    return;
  }

  incrementViews(id);
  renderRecipe(recipe);
  renderRelated(recipe.id);
}

function showNotFound() {
  window.location.href = '404.html';
}

function incrementViews(id) {
  const key = `views_${id}`;
  const current = parseInt(localStorage.getItem(key) || '0');
  localStorage.setItem(key, current + 1);
}

function getViewCount(id) {
  const key = `views_${id}`;
  return parseInt(localStorage.getItem(key) || '0');
}

function renderRecipe(recipe) {
  const fav = isFav(recipe.id);

  const headerEl = document.getElementById('recipe-header');
  if (headerEl) {
    headerEl.innerHTML = `
      <div class="recipe-header-bg">
        <img src="${recipe.image}" alt="${recipe.title}">
        <div class="recipe-header-overlay"></div>
      </div>
      <div class="recipe-header-content container">
        <h1 class="recipe-title">${recipe.title}</h1>
        <div class="recipe-meta-bar">
          <span class="recipe-meta-item"><span class="icon">⏱</span> ${recipe.time} мин</span>
          <span class="recipe-meta-item"><span class="icon">👤</span> ${recipe.servings} порций</span>
          <span class="recipe-meta-item"><span class="icon">📊</span> ${getDifficultyLabel(recipe.difficulty)}</span>
          <span class="recipe-meta-item"><span class="icon">🔥</span> ${recipe.calories} ккал</span>
          <span class="recipe-meta-item"><span class="icon">👁</span> ${(recipe.views || 0) + getViewCount(recipe.id)}</span>
        </div>
      </div>
    `;
  }

  const bodyEl = document.getElementById('recipe-body');
  if (bodyEl) {
    bodyEl.innerHTML = `
      <div class="recipe-sidebar">
        <p class="recipe-description-block">${recipe.description || ''}</p>
        <button class="recipe-card-favorite ${fav ? 'active' : ''}"
                data-id="${recipe.id}"
                style="position:static;width:100%;margin-bottom:1rem;border-radius:var(--radius-md)">
          ${fav ? '♥ В избранном' : '♡ Добавить в избранное'}
        </button>
        <div class="ingredients-card">
          <h3 class="ingredients-title">🍽 Ингредиенты</h3>
          <div class="servings-control">
            <span class="servings-label">Порции:</span>
            <div class="servings-buttons">
              <button class="servings-btn active" data-multiplier="1">×1</button>
              <button class="servings-btn" data-multiplier="2">×2</button>
              <button class="servings-btn" data-multiplier="4">×4</button>
            </div>
          </div>
          <ul class="ingredients-list" id="ingredients-list">
            ${recipe.ingredients.map((ing) => `
              <li class="ingredient-item">
                <span class="ingredient-checkbox">✓</span>
                <span class="ingredient-text">
                  <strong data-amount="${ing.amount}">${ing.amount}</strong> ${ing.unit} ${ing.name}
                </span>
              </li>
            `).join('')}
          </ul>
          <button class="print-btn">
            🖨 Распечатать рецепт
          </button>
        </div>
      </div>
      <div class="recipe-steps">
        <h2 class="steps-title">📝 Пошаговое приготовление</h2>
        ${recipe.steps.map((step, i) => `
          <div class="step-item">
            <div class="step-number">${i + 1}</div>
            <div class="step-content">
              <p class="step-text">${step.text}</p>
              ${step.image ? `<div class="step-image"><img src="${step.image}" alt="Шаг ${i+1}"></div>` : ''}
            </div>
          </div>
        `).join('')}
      </div>
    `;

    // Servings control
    document.querySelectorAll('.servings-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.servings-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        updateIngredients(recipe, parseFloat(btn.dataset.multiplier));
      });
    });

    // Ingredient checkboxes
    document.querySelectorAll('.ingredient-item').forEach(item => {
      item.addEventListener('click', () => {
        item.classList.toggle('checked');
      });
    });

    // Print button
    document.querySelector('.print-btn').addEventListener('click', () => window.print());
  }
}

function updateIngredients(recipe, multiplier) {
  const items = document.querySelectorAll('.ingredient-item');
  items.forEach((item, i) => {
    const ing = recipe.ingredients[i];
    const amountEl = item.querySelector('[data-amount]');
    if (amountEl && ing) {
      const newAmount = ing.amount * multiplier;
      amountEl.textContent = Number.isInteger(newAmount) ? newAmount : newAmount.toFixed(1);
    }
  });
}

async function renderRelated(recipeId) {
  const container = document.getElementById('related-recipes');
  if (!container) return;

  const all = await DATA.load();
  const recipe = all.find(r => r.id === recipeId);
  const related = all
    .filter(r => recipe && r.category === recipe.category && r.id !== recipe.id)
    .slice(0, 3);

  if (related.length === 0) {
    container.style.display = 'none';
    return;
  }

  container.innerHTML = `
    <h2 class="steps-title" style="margin-top:0">Похожие рецепты</h2>
    <div class="recipes-grid">
      ${related.map(r => renderCard(r)).join('')}
    </div>
  `;
  initScrollAnimations();
}

// Init on page load
document.addEventListener('DOMContentLoaded', loadRecipe);