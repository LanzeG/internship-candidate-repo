import React from 'react';

function getStockStatus(stock) {
  if (stock === 0) {
    return { label: 'Out of Stock', className: 'out-of-stock' };
  }
  if (stock <= 5) {
    return { label: 'Low Stock', className: 'low-stock' };
  }
  return { label: 'In Stock', className: 'in-stock' };
}

export default function ProductCard({ product, index, onUpdateStock, onDelete }) {
  const status = getStockStatus(product.stock);

  return (
    <article className="product-card">
      <div className="card-top">
        <span className="category-tag">{product.category}</span>
        <span className={`stock-badge ${status.className}`}>{status.label}</span>
      </div>

      <div>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-sku">SKU: {product.sku}</p>
      </div>

      <div className="product-price">${Number(product.price).toFixed(2)}</div>

      <div className="card-footer">
        <div className="stock-controls">
          <button
            type="button"
            className="btn btn-icon"
            aria-label={`Decrease stock for ${product.name}`}
            disabled={product.stock <= 0}
            onClick={() => onUpdateStock(product.id, -1)}
          >
            -
          </button>
          <span className="stock-number">{product.stock}</span>
          <button
            type="button"
            className="btn btn-icon"
            aria-label={`Increase stock for ${product.name}`}
            onClick={() => onUpdateStock(product.id, 1)}
          >
            +
          </button>
        </div>

        <button
          type="button"
          className="btn btn-danger-outline"
          onClick={() => onDelete(index)}
        >
          Delete
        </button>
      </div>
    </article>
  );
}
