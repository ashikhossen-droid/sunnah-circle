const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export const PORTAL_URLS = {
  store: import.meta.env.VITE_STORE_URL || 'http://localhost:3000',
  vendor: import.meta.env.VITE_VENDOR_URL || 'http://localhost:3001',
  admin: import.meta.env.VITE_ADMIN_URL || 'http://localhost:3002'
};

const authHeader = () => {
  const token = localStorage.getItem('sunnah_vendor_token');
  return token ? { 'Authorization': `Bearer ${token}` } : {};
};

export const vendorApi = {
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

  async getProfile() {
    const res = await fetch(`${API_BASE_URL}/auth/me`, {
      headers: authHeader()
    });
    if (!res.ok) throw new Error('Failed to fetch profile');
    return res.json();
  },

  // Dashboard
  async getDashboard() {
    const res = await fetch(`${API_BASE_URL}/vendors/dashboard`, {
      headers: authHeader()
    });
    if (!res.ok) throw new Error('Failed to fetch vendor dashboard data');
    return res.json();
  },

  // Products
  async getMyProducts() {
    const res = await fetch(`${API_BASE_URL}/products/vendor/my-products`, {
      headers: authHeader()
    });
    if (!res.ok) throw new Error('Failed to fetch products');
    return res.json();
  },

  async createProduct(productData) {
    const res = await fetch(`${API_BASE_URL}/products/vendor`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...authHeader()
      },
      body: JSON.stringify(productData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to create product');
    return data;
  },

  async updateProduct(id, productData) {
    const res = await fetch(`${API_BASE_URL}/products/vendor/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...authHeader()
      },
      body: JSON.stringify(productData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to update product');
    return data;
  },

  async deleteProduct(id) {
    const res = await fetch(`${API_BASE_URL}/products/vendor/${id}`, {
      method: 'DELETE',
      headers: authHeader()
    });
    if (!res.ok) throw new Error('Failed to delete product');
    return res.json();
  },

  // Orders
  async getMyOrders() {
    const res = await fetch(`${API_BASE_URL}/orders/vendor/my-orders`, {
      headers: authHeader()
    });
    if (!res.ok) throw new Error('Failed to fetch orders');
    return res.json();
  },

  async updateOrderItemStatus(itemId, status) {
    const res = await fetch(`${API_BASE_URL}/orders/vendor/items/${itemId}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...authHeader()
      },
      body: JSON.stringify({ status })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to update item status');
    return data;
  },

  // Payouts
  async getPayouts() {
    const res = await fetch(`${API_BASE_URL}/vendors/payouts`, {
      headers: authHeader()
    });
    if (!res.ok) throw new Error('Failed to fetch payouts');
    return res.json();
  },

  async requestPayout(amount, paymentMethod, accountDetails, note) {
    const res = await fetch(`${API_BASE_URL}/vendors/payout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...authHeader()
      },
      body: JSON.stringify({
        amount: Number(amount),
        payment_method: paymentMethod,
        account_details: accountDetails,
        note
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Payout request failed');
    return data;
  },

  // Settings
  async updateStoreSettings(settings) {
    const res = await fetch(`${API_BASE_URL}/vendors/settings`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...authHeader()
      },
      body: JSON.stringify(settings)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to update settings');
    return data;
  },

  // Categories
  async getCategories() {
    const res = await fetch(`${API_BASE_URL}/categories`);
    if (!res.ok) throw new Error('Failed to fetch categories');
    return res.json();
  }
};
