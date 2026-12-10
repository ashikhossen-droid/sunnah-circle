const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
export const PORTAL_URLS = {
  store: import.meta.env.VITE_STORE_URL || 'http://localhost:3000',
  vendor: import.meta.env.VITE_VENDOR_URL || 'http://localhost:3001',
  admin: import.meta.env.VITE_ADMIN_URL || 'http://localhost:3002'
};

const authHeader = () => {
  const token = localStorage.getItem('sunnah_admin_token');
  return token ? { 'Authorization': `Bearer ${token}` } : {};
};

export const adminApi = {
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

  // Dashboard
  async getDashboard() {
    const res = await fetch(`${API_BASE_URL}/admin/dashboard`, {
      headers: authHeader()
    });
    if (!res.ok) throw new Error('Failed to fetch admin dashboard');
    return res.json();
  },

  // Products Moderation
  async getAllProducts() {
    const res = await fetch(`${API_BASE_URL}/products/admin/all`, {
      headers: authHeader()
    });
    if (!res.ok) throw new Error('Failed to fetch admin products');
    return res.json();
  },

  async approveProduct(id, status) {
    const res = await fetch(`${API_BASE_URL}/products/admin/approve/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...authHeader()
      },
      body: JSON.stringify({ status })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to update product status');
    return data;
  },

  // Vendors
  async getVendors() {
    const res = await fetch(`${API_BASE_URL}/admin/vendors`, {
      headers: authHeader()
    });
    if (!res.ok) throw new Error('Failed to fetch vendors');
    return res.json();
  },

  async updateVendorStatus(id, status, commissionRate) {
    const res = await fetch(`${API_BASE_URL}/admin/vendors/${id}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...authHeader()
      },
      body: JSON.stringify({ status, commission_rate: commissionRate })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to update vendor');
    return data;
  },

  // Payouts
  async getPayouts() {
    const res = await fetch(`${API_BASE_URL}/admin/payouts`, {
      headers: authHeader()
    });
    if (!res.ok) throw new Error('Failed to fetch payouts');
    return res.json();
  },

  async updatePayoutStatus(id, status, note) {
    const res = await fetch(`${API_BASE_URL}/admin/payouts/${id}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...authHeader()
      },
      body: JSON.stringify({ status, note })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to update payout');
    return data;
  },

  // Orders
  async getAllOrders() {
    const res = await fetch(`${API_BASE_URL}/orders/admin/all`, {
      headers: authHeader()
    });
    if (!res.ok) throw new Error('Failed to fetch all orders');
    return res.json();
  },

  async updateOrderStatus(id, status) {
    const res = await fetch(`${API_BASE_URL}/orders/admin/${id}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...authHeader()
      },
      body: JSON.stringify({ status })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to update order status');
    return data;
  },

  // Settings
  async getSettings() {
    const res = await fetch(`${API_BASE_URL}/admin/settings`, {
      headers: authHeader()
    });
    if (!res.ok) throw new Error('Failed to fetch settings');
    return res.json();
  },

  async updateSettings(settings) {
    const res = await fetch(`${API_BASE_URL}/admin/settings`, {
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

  // Customers Management
  async getCustomers(search = '') {
    const url = search ? `${API_BASE_URL}/admin/customers?search=${encodeURIComponent(search)}` : `${API_BASE_URL}/admin/customers`;
    const res = await fetch(url, {
      headers: authHeader()
    });
    if (!res.ok) throw new Error('Failed to fetch customers');
    return res.json();
  },

  async updateCustomerStatus(id, status) {
    const res = await fetch(`${API_BASE_URL}/admin/customers/${id}/status`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...authHeader()
      },
      body: JSON.stringify({ status })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to update customer status');
    return data;
  },

  // Audit Logs & Security
  async getAuditLogs() {
    const res = await fetch(`${API_BASE_URL}/admin/audit-logs`, {
      headers: authHeader()
    });
    if (!res.ok) throw new Error('Failed to fetch audit logs');
    return res.json();
  },

  // Bulk Product Moderation
  async bulkApproveProducts() {
    const res = await fetch(`${API_BASE_URL}/admin/products/bulk-approve`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...authHeader()
      }
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Failed to bulk approve products');
    return data;
  }
};
