const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export const API_ORIGIN = API_BASE_URL.replace(/\/api\/?$/, '');
export const PORTAL_URLS = {
  store: import.meta.env.VITE_STORE_URL || 'http://localhost:3000',
  vendor: import.meta.env.VITE_VENDOR_URL || 'http://localhost:3001',
  admin: import.meta.env.VITE_ADMIN_URL || 'http://localhost:3002'
};

export const api = {
  // Products
  async getProducts(params = {}) {
    const queryParams = { limit: '250', ...params };
    const query = new URLSearchParams(queryParams).toString();
    const res = await fetch(`${API_BASE_URL}/products?${query}`);
    if (!res.ok) throw new Error('Failed to fetch products');
    return res.json();
  },

  async getFlashDeals() {
    const res = await fetch(`${API_BASE_URL}/products/flash-deals`);
    if (!res.ok) throw new Error('Failed to fetch flash deals');
    return res.json();
  },

  async getProductBySlug(slug) {
    const res = await fetch(`${API_BASE_URL}/products/details/${slug}`);
    if (!res.ok) throw new Error('Failed to fetch product details');
    return res.json();
  },

  // Categories
  async getCategories() {
    const res = await fetch(`${API_BASE_URL}/categories`);
    if (!res.ok) throw new Error('Failed to fetch categories');
    return res.json();
  },

  // Vendors
  async getVendors() {
    const res = await fetch(`${API_BASE_URL}/vendors`);
    if (!res.ok) throw new Error('Failed to fetch vendors');
    return res.json();
  },

  // Reviews
  async submitReview(productId, reviewData, token = null) {
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;
    const res = await fetch(`${API_BASE_URL}/products/${productId}/reviews`, {
      method: 'POST',
      headers,
      body: JSON.stringify(reviewData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to submit review');
    return data;
  },

  // Orders & Checkout
  async createOrder(orderData, token = null) {
    const headers = { 'Content-Type': 'application/json' };
    if (token) headers['Authorization'] = `Bearer ${token}`;

    const res = await fetch(`${API_BASE_URL}/orders/checkout`, {
      method: 'POST',
      headers,
      body: JSON.stringify(orderData)
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || 'Failed to place order');
    }
    return res.json();
  },

  async getMyOrders(token) {
    const res = await fetch(`${API_BASE_URL}/orders/my-orders`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || 'Failed to fetch customer orders');
    }
    return res.json();
  },

  // Tracking
  async trackOrder(orderNumber) {
    const res = await fetch(`${API_BASE_URL}/orders/track/${encodeURIComponent(orderNumber)}`);
    if (!res.ok) {
      const err = await res.json().catch(() => ({}));
      throw new Error(err.message || 'Order not found');
    }
    return res.json();
  },

  // Auth
  async login(email, password) {
    const res = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Login failed');
    return data;
  },

  async register(userData) {
    const res = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Registration failed');
    return data;
  }
};
