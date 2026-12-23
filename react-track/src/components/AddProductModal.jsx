import React, { useState } from 'react';
import { CATEGORIES } from '../mockApi.js';

const PRODUCT_CATEGORIES = CATEGORIES.filter((cat) => cat !== 'All');

export default function AddProductModal({ isOpen, onClose, onAddProduct }) {
  const [name, setName] = useState('');
  const [sku, setSku] = useState('');
  const [category, setCategory] = useState(PRODUCT_CATEGORIES[0]);
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [error, setError] = useState('');

  function handleSubmit() {
    if (!name.trim() || !sku.trim() || price === '' || Number(price) <= 0 || stock === '' || !Number.isInteger(Number(stock)) || Number(stock) < 0) {
      setError('Please enter a valid name, SKU, price (> 0), and whole-number stock (>= 0).');
      return;
    }

    onAddProduct({
      id: `prod-${Date.now()}`,
      name: name.trim(),
      sku: sku.trim(),
      category,
      price,
      stock,
    });
    onClose();
  }

  return (
    <div
      className={isOpen ? 'modal-backdrop' : 'modal-backdrop hidden'}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div className="modal-card">
        <div className="modal-header">
          <h2 id="modal-title">Add New Product</h2>
          <button type="button" className="btn btn-icon" aria-label="Close modal" onClick={onClose}>
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="product-name">Product Name</label>
            <input
              id="product-name"
              type="text"
              placeholder="e.g. Mechanical Numpad"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="product-sku">SKU</label>
            <input
              id="product-sku"
              type="text"
              placeholder="e.g. ACC-109"
              value={sku}
              onChange={(e) => setSku(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="product-category">Category</label>
            <select
              id="product-category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {PRODUCT_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="product-price">Price ($)</label>
              <input
                id="product-price"
                type="number"
                step="0.01"
                placeholder="0.00"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="product-stock">Initial Stock</label>
              <input
                id="product-stock"
                type="number"
                placeholder="0"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
              />
            </div>
          </div>

          {error && <p className="form-error">{error}</p>}

          <div className="modal-actions">
            <button type="button" className="btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
