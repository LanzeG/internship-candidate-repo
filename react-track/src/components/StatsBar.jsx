import React from 'react';

export default function StatsBar({ products }) {
  const totalProducts = products.length;
  const totalValue = products.reduce((sum, item) => sum + item.price, 0);
  const formattedValue = totalValue.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
  const lowStockCount = products.filter((item) => item.stock <= 5).length;
  const outOfStockCount = products.filter((item) => item.stock === 0).length;

  return (
    <section className="stats-grid" aria-label="Inventory Summary">
      <div className="stat-card">
        <div className="stat-label">Total Products</div>
        <div className="stat-value">{totalProducts}</div>
      </div>

      <div className="stat-card">
        <div className="stat-label">Total Inventory Value</div>
        <div className="stat-value">${formattedValue}</div>
      </div>

      <div className="stat-card">
        <div className="stat-label">Low Stock</div>
        <div className="stat-value warning">{lowStockCount}</div>
      </div>

      <div className="stat-card">
        <div className="stat-label">Out of Stock</div>
        <div className="stat-value danger">{outOfStockCount}</div>
      </div>
    </section>
  );
}
