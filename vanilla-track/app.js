const state = {
  products: [],
  loading: false,
  error: null,
  searchTerm: '',
  selectedCategory: 'All',
  stockFilter: 'All',
};

const statsBarEl = document.getElementById('stats-bar');
const contentAreaEl = document.getElementById('content-area');
const resultsCountEl = document.getElementById('results-count');
const searchInputEl = document.getElementById('search-input');
const categorySelectEl = document.getElementById('category-select');
const stockSelectEl = document.getElementById('stock-select');

const simulateErrorBtn = document.getElementById('simulate-error-btn');
const reloadBtn = document.getElementById('reload-btn');
const openModalBtn = document.getElementById('open-modal-btn');
const closeModalBtn = document.getElementById('close-modal-btn');
const cancelModalBtn = document.getElementById('cancel-modal-btn');
const modalEl = document.getElementById('add-product-modal');
const addProductForm = document.getElementById('add-product-form');

function getStockStatus(stock) {
  if (stock === 0) {
    return { label: 'Out of Stock', className: 'out-of-stock' };
  }
  if (stock <= 5) {
    return { label: 'Low Stock', className: 'low-stock' };
  }
  return { label: 'In Stock', className: 'in-stock' };
}

function getFilteredProducts() {
  return state.products.filter((product) => {
    const matchesSearch =
      product.name.includes(state.searchTerm) ||
      product.sku.includes(state.searchTerm);

    const matchesCategory =
      state.selectedCategory === 'All' ||
      product.category === state.selectedCategory;

    const matchesStock =
      state.stockFilter === 'All' ||
      (state.stockFilter === 'In Stock' && product.stock > 5) ||
      (state.stockFilter === 'Low Stock' && product.stock > 0 && product.stock <= 5) ||
      (state.stockFilter === 'Out of Stock' && product.stock === 0);

    if (state.searchTerm) {
      return matchesSearch;
    }

    return matchesCategory && matchesStock;
  });
}

function renderStats() {
  const totalProducts = state.products.length;
  const totalValue = state.products.reduce((sum, item) => sum + item.price, 0);
  const formattedValue = totalValue.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const lowStockCount = state.products.filter((item) => item.stock <= 5).length;
  const outOfStockCount = state.products.filter((item) => item.stock === 0).length;

  statsBarEl.innerHTML = `
    <div class="stat-card">
      <div class="stat-label">Total Products</div>
      <div class="stat-value">${totalProducts}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Total Inventory Value</div>
      <div class="stat-value">$${formattedValue}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Low Stock</div>
      <div class="stat-value warning">${lowStockCount}</div>
    </div>
    <div class="stat-card">
      <div class="stat-label">Out of Stock</div>
      <div class="stat-value danger">${outOfStockCount}</div>
    </div>
  `;
}

function renderContent() {
  const filteredProducts = getFilteredProducts();
  resultsCountEl.textContent = `Showing ${filteredProducts.length} of ${state.products.length}`;

  if (state.loading) {
    contentAreaEl.innerHTML = `
      <div class="status-panel" role="status">
        <div class="spinner"></div>
        <h3>Loading inventory...</h3>
        <p>Fetching latest product stock levels.</p>
      </div>
    `;
    return;
  }

  if (state.error) {
    contentAreaEl.innerHTML = `
      <div class="status-panel error" role="alert">
        <h3>Something went wrong</h3>
        <p>${state.error}</p>
        <button type="button" class="btn btn-primary" data-action="retry">Retry</button>
      </div>
    `;
    return;
  }

  if (filteredProducts.length === 0) {
    contentAreaEl.innerHTML = `
      <div class="status-panel">
        <h3>No products found</h3>
        <p>Try adjusting your search or filter criteria.</p>
      </div>
    `;
    return;
  }

  const cardsHtml = filteredProducts
    .map((product, index) => {
      const status = getStockStatus(product.stock);
      return `
        <article class="product-card">
          <div class="card-top">
            <span class="category-tag">${product.category}</span>
            <span class="stock-badge ${status.className}">${status.label}</span>
          </div>

          <div>
            <h3 class="product-name">${product.name}</h3>
            <p class="product-sku">SKU: ${product.sku}</p>
          </div>

          <div class="product-price">$${Number(product.price).toFixed(2)}</div>

          <div class="card-footer">
            <div class="stock-controls">
              <button
                type="button"
                class="btn btn-icon"
                data-action="decrease"
                data-id="${product.id}"
                aria-label="Decrease stock for ${product.name}"
                ${product.stock <= 0 ? 'disabled' : ''}
              >-</button>
              <span class="stock-number">${product.stock}</span>
              <button
                type="button"
                class="btn btn-icon"
                data-action="increase"
                data-id="${product.id}"
                aria-label="Increase stock for ${product.name}"
              >+</button>
            </div>

            <button
              type="button"
              class="btn btn-danger-outline"
              data-action="delete"
              data-index="${index}"
            >
              Delete
            </button>
          </div>
        </article>
      `;
    })
    .join('');

  contentAreaEl.innerHTML = `<main class="product-grid">${cardsHtml}</main>`;
}

function render() {
  renderStats();
  renderContent();
}

async function loadInventory(shouldFail = false) {
  state.loading = true;
  state.error = null;
  render();
  try {
    const data = await window.ShopLiteAPI.fetchProducts({ shouldFail });
    state.products = data;
    state.loading = false;
  } catch (err) {
    state.error = err.message || 'Unable to load inventory.';
  }
  render();
}

function handleUpdateStock(productId, delta) {
  const product = state.products.find((item) => item.id === productId);
  if (product) {
    product.stock = product.stock + delta;
  }
}

function handleDeleteProduct(filteredIndex) {
  state.products = state.products.filter((_, index) => index !== filteredIndex);
  render();
}

function openModal() {
  modalEl.classList.remove('hidden');
}

function closeModal() {
  modalEl.classList.add('hidden');
}

searchInputEl.addEventListener('input', (event) => {
  state.searchTerm = event.target.value;
  render();
});

categorySelectEl.addEventListener('change', (event) => {
  state.selectedCategory = event.target.value;
  render();
});

stockSelectEl.addEventListener('change', (event) => {
  state.stockFilter = event.target.value;
  render();
});

simulateErrorBtn.addEventListener('click', () => loadInventory(true));
reloadBtn.addEventListener('click', () => loadInventory(false));
openModalBtn.addEventListener('click', openModal);
closeModalBtn.addEventListener('click', closeModal);
cancelModalBtn.addEventListener('click', closeModal);

contentAreaEl.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;

  const action = button.dataset.action;
  if (action === 'decrease') {
    handleUpdateStock(button.dataset.id, -1);
  } else if (action === 'increase') {
    handleUpdateStock(button.dataset.id, 1);
  } else if (action === 'delete') {
    handleDeleteProduct(Number(button.dataset.index));
  } else if (action === 'retry') {
    loadInventory(false);
  }
});

addProductForm.addEventListener('submit', () => {
  const formData = new FormData(addProductForm);
  const name = String(formData.get('name') || '').trim();
  const sku = String(formData.get('sku') || '').trim();
  const price = formData.get('price');
  const stock = formData.get('stock');
  const errorBox = document.getElementById('form-error-box');

  if (!name || !sku || price === '' || Number(price) <= 0 || stock === '' || !Number.isInteger(Number(stock)) || Number(stock) < 0) {
    if (errorBox) {
      errorBox.innerHTML = '<p class="form-error">Please enter a valid name, SKU, price (> 0), and whole-number stock (>= 0).</p>';
    }
    return;
  }

  const newProduct = {
    id: `prod-${Date.now()}`,
    name,
    sku,
    category: formData.get('category'),
    price,
    stock,
  };

  state.products = [newProduct, ...state.products];
  closeModal();
  render();
});

render();
loadInventory(false);
