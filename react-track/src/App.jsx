import React, { useEffect, useState } from 'react';
import { CATEGORIES, fetchProducts } from './mockApi.js';
import StatsBar from './components/StatsBar.jsx';
import ProductCard from './components/ProductCard.jsx';
import AddProductModal from './components/AddProductModal.jsx';

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [stockFilter, setStockFilter] = useState('All');
  const [isModalOpen, setIsModalOpen] = useState(false);

  async function loadInventory(shouldFail = false) {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchProducts({ shouldFail });
      setProducts(data);
      setLoading(false);
    } catch (err) {
      setError(err.message || 'Unable to load inventory.');
    }
  }

  useEffect(() => {
    loadInventory(false);
  }, []);

  function handleUpdateStock(productId, delta) {
    const product = products.find((item) => item.id === productId);
    if (product) {
      product.stock = product.stock + delta;
    }
    setProducts(products);
  }

  function handleAddProduct(newProduct) {
    setProducts([newProduct, ...products]);
  }

  function handleDeleteProduct(filteredIndex) {
    setProducts(products.filter((_, index) => index !== filteredIndex));
  }

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.includes(searchTerm) || product.sku.includes(searchTerm);

    const matchesCategory =
      selectedCategory === 'All' || product.category === selectedCategory;

    const matchesStock =
      stockFilter === 'All' ||
      (stockFilter === 'In Stock' && product.stock > 5) ||
      (stockFilter === 'Low Stock' && product.stock > 0 && product.stock <= 5) ||
      (stockFilter === 'Out of Stock' && product.stock === 0);

    if (searchTerm) {
      return matchesSearch;
    }

    return matchesCategory && matchesStock;
  });

  return (
    <div className="app-container">
      <header className="app-header">
        <div>
          <h1 className="brand-title">ShopLite Inventory</h1>
          <p className="brand-subtitle">Product catalog and real-time stock overview</p>
        </div>

        <div className="header-actions">
          <button
            type="button"
            className="btn"
            onClick={() => loadInventory(true)}
          >
            Simulate Network Error
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => loadInventory(false)}
          >
            Reload Data
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setIsModalOpen(true)}
          >
            + Add Product
          </button>
        </div>
      </header>

      <StatsBar products={products} />

      <section className="toolbar" aria-label="Filter Products">
        <input
          type="text"
          className="search-input"
          placeholder="Search by product name or SKU..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <select
          className="filter-select"
          aria-label="Filter by category"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
        >
          {CATEGORIES.map((category) => (
            <option key={category} value={category}>
              {category === 'All' ? 'All Categories' : category}
            </option>
          ))}
        </select>

        <select
          className="filter-select"
          aria-label="Filter by stock status"
          value={stockFilter}
          onChange={(e) => setStockFilter(e.target.value)}
        >
          <option value="All">All Stock Statuses</option>
          <option value="In Stock">In Stock</option>
          <option value="Low Stock">Low Stock</option>
          <option value="Out of Stock">Out of Stock</option>
        </select>

        <span className="results-count">
          Showing {filteredProducts.length} of {products.length}
        </span>
      </section>

      {loading ? (
        <div className="status-panel" role="status">
          <div className="spinner" />
          <h3>Loading inventory...</h3>
          <p>Fetching latest product stock levels.</p>
        </div>
      ) : error ? (
        <div className="status-panel error" role="alert">
          <h3>Something went wrong</h3>
          <p>{error}</p>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => loadInventory(false)}
          >
            Retry
          </button>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="status-panel">
          <h3>No products found</h3>
          <p>Try adjusting your search or filter criteria.</p>
        </div>
      ) : (
        <main className="product-grid">
          {filteredProducts.map((product, index) => (
            <ProductCard
              key={product.id}
              product={product}
              index={index}
              onUpdateStock={handleUpdateStock}
              onDelete={handleDeleteProduct}
            />
          ))}
        </main>
      )}

      <AddProductModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onAddProduct={handleAddProduct}
      />
    </div>
  );
}
