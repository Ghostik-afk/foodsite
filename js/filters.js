// Filters module - manages search, filters, and sorting

class RecipeFilter {
  constructor(options = {}) {
    this.container = options.container || document.getElementById('recipe-grid');
    this.countEl = options.countEl || document.getElementById('results-count');
    this.searchInput = options.searchInput || document.getElementById('search-input');
    this.searchSuggestions = options.searchSuggestions || document.getElementById('search-suggestions');
    this.clearBtn = options.clearBtn || document.getElementById('clear-filters');
    this.sortSelect = options.sortSelect || document.getElementById('sort-select');

    this.state = {
      query: '',
      category: '',
      time: '',
      difficulty: [],
      sort: 'new'
    };

    this.debounceTimer = null;
    this.init();
  }

  init() {
    // Load initial state from URL params
    const params = new URLSearchParams(window.location.search);
    if (params.get('category')) this.state.category = params.get('category');

    // Search input
    if (this.searchInput) {
      this.searchInput.addEventListener('input', (e) => {
        clearTimeout(this.debounceTimer);
        this.debounceTimer = setTimeout(() => {
          this.state.query = e.target.value;
          this.render();
        }, 300);
        this.showSuggestions(e.target.value);
      });

      this.searchInput.addEventListener('blur', () => {
        setTimeout(() => this.hideSuggestions(), 200);
      });
    }

    // Filter chips
    document.querySelectorAll('[data-filter-category]').forEach(chip => {
      chip.addEventListener('click', () => {
        const val = chip.dataset.filterCategory;
        this.state.category = this.state.category === val ? '' : val;
        this.updateChipStates();
        this.render();
      });
    });

    document.querySelectorAll('[data-filter-time]').forEach(chip => {
      chip.addEventListener('click', () => {
        this.state.time = this.state.time === chip.dataset.filterTime ? '' : chip.dataset.filterTime;
        this.updateChipStates();
        this.render();
      });
    });

    document.querySelectorAll('[data-filter-difficulty]').forEach(chip => {
      chip.addEventListener('click', () => {
        const val = chip.dataset.filterDifficulty;
        if (this.state.difficulty.includes(val)) {
          this.state.difficulty = this.state.difficulty.filter(d => d !== val);
        } else {
          this.state.difficulty.push(val);
        }
        this.updateChipStates();
        this.render();
      });
    });

    // Sort select
    if (this.sortSelect) {
      this.sortSelect.addEventListener('change', (e) => {
        this.state.sort = e.target.value;
        this.render();
      });
    }

    // Clear button
    if (this.clearBtn) {
      this.clearBtn.addEventListener('click', () => this.clearFilters());
    }

    // Initial render
    this.updateChipStates();
    this.render();
  }

  updateChipStates() {
    document.querySelectorAll('[data-filter-category]').forEach(chip => {
      chip.classList.toggle('active', chip.dataset.filterCategory === this.state.category);
    });
    document.querySelectorAll('[data-filter-time]').forEach(chip => {
      chip.classList.toggle('active', chip.dataset.filterTime === this.state.time);
    });
    document.querySelectorAll('[data-filter-difficulty]').forEach(chip => {
      chip.classList.toggle('active', this.state.difficulty.includes(chip.dataset.filterDifficulty));
    });

    if (this.searchInput) {
      this.searchInput.value = this.state.query;
    }
  }

  showSuggestions(query) {
    if (!this.searchSuggestions || !query || query.length < 2) {
      this.hideSuggestions();
      return;
    }

    const matches = DATA.search(query).slice(0, 5);
    if (matches.length === 0) {
      this.hideSuggestions();
      return;
    }

    this.searchSuggestions.innerHTML = matches.map(r => `
      <a href="recipe.html?id=${r.id}" class="suggestion-item">
        <span>🔍</span>
        <span>${r.title}</span>
      </a>
    `).join('');
    this.searchSuggestions.classList.add('visible');
  }

  hideSuggestions() {
    if (this.searchSuggestions) {
      this.searchSuggestions.classList.remove('visible');
    }
  }

  clearFilters() {
    this.state = { query: '', category: '', time: '', difficulty: [], sort: this.state.sort };
    this.updateChipStates();
    this.render();
  }

  async render() {
    if (!this.container) return;

    let recipes = await DATA.load();

    // Apply filters
    if (this.state.query) {
      recipes = DATA.search(this.state.query);
    }
    if (this.state.category) {
      recipes = recipes.filter(r => r.category === this.state.category);
    }
    if (this.state.time) {
      recipes = recipes.filter(r => {
        if (this.state.time === 'fast') return r.time <= 15;
        if (this.state.time === 'medium') return r.time > 15 && r.time <= 30;
        if (this.state.time === 'long') return r.time > 30 && r.time <= 60;
        if (this.state.time === 'very-long') return r.time > 60;
        return true;
      });
    }
    if (this.state.difficulty.length > 0) {
      recipes = recipes.filter(r => this.state.difficulty.includes(r.difficulty));
    }

    // Sort
    recipes = this.sort(recipes);

    // Update count
    if (this.countEl) {
      const countText = recipes.length === 0
        ? 'Ничего не найдено'
        : `Найдено рецептов: ${recipes.length}`;
      this.countEl.textContent = countText;
    }

    // Render
    if (recipes.length === 0) {
      this.container.innerHTML = renderEmptyState(
        '🍳',
        'Ничего не найдено',
        'Попробуйте изменить фильтры или поисковый запрос',
        'Открыть каталог',
        'catalog.html'
      );
    } else {
      this.container.innerHTML = recipes.map(r => renderCard(r)).join('');
      initScrollAnimations();
    }
  }

  sort(recipes) {
    const s = this.state.sort;
    if (s === 'new') return [...recipes].reverse();
    if (s === 'popular') return [...recipes].sort((a, b) => (b.views || 0) - (a.views || 0));
    if (s === 'fast') return [...recipes].sort((a, b) => a.time - b.time);
    return recipes;
  }
}