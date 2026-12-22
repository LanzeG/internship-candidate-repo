window.ShopLiteAPI = (function () {
  const INITIAL_PRODUCTS = [
    {
      id: 'prod-101',
      name: 'Wireless Mouse',
      sku: 'ACC-101',
      category: 'Accessories',
      price: 29.99,
      stock: 14,
    },
    {
      id: 'prod-102',
      name: 'Mechanical Keyboard',
      sku: 'ACC-102',
      category: 'Accessories',
      price: 89.5,
      stock: 4,
    },
    {
      id: 'prod-103',
      name: 'Noise-Cancelling Headphones',
      sku: 'AUD-201',
      category: 'Audio',
      price: 199.99,
      stock: 7,
    },
    {
      id: 'prod-104',
      name: 'USB-C Multiport Hub',
      sku: 'ACC-103',
      category: 'Accessories',
      price: 45.0,
      stock: 0,
    },
    {
      id: 'prod-105',
      name: '27-inch 4K Monitor',
      sku: 'ELC-301',
      category: 'Electronics',
      price: 349.95,
      stock: 3,
    },
    {
      id: 'prod-106',
      name: 'Ergonomic Laptop Stand',
      sku: 'WKS-401',
      category: 'Workspace',
      price: 39.99,
      stock: 11,
    },
    {
      id: 'prod-107',
      name: 'Studio Condenser Mic',
      sku: 'AUD-202',
      category: 'Audio',
      price: 129.49,
      stock: 2,
    },
    {
      id: 'prod-108',
      name: 'LED Desk Lamp',
      sku: 'WKS-402',
      category: 'Workspace',
      price: 34.0,
      stock: 0,
    },
  ];

  function fetchProducts(options) {
    const shouldFail = options && options.shouldFail;
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (shouldFail) {
          reject(new Error('Network error: Unable to load inventory from server.'));
          return;
        }
        resolve(INITIAL_PRODUCTS.map((item) => ({ ...item })));
      }, 650);
    });
  }

  return {
    fetchProducts,
  };
})();
