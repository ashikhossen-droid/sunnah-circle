import React, { createContext, useContext, useState, useEffect } from 'react';
import { adminApi } from '../services/api';

const AdminContext = createContext();

export const AdminProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('sunnah_admin_token') || null);
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('sunnah_admin_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [payouts, setPayouts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [categoryStats, setCategoryStats] = useState([]);
  const [paymentStats, setPaymentStats] = useState([]);
  const [settings, setSettings] = useState({});
  const [loading, setLoading] = useState(false);
  const [toasts, setToasts] = useState([]);

  const showToast = (message, type = 'success') => {
    const id = Date.now() + Math.random().toString();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3500);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Auto-login as Sunnah Circle Super Admin if no token present
  useEffect(() => {
    localStorage.removeItem('daraz_admin_token');
    localStorage.removeItem('daraz_admin_user');
    if (!token) {
      demoLogin('admin@sunnahcircle.com', 'admin123');
    } else {
      loadAllData();
    }
  }, [token]);

  const demoLogin = async (email, password) => {
    try {
      setLoading(true);
      const res = await adminApi.login(email, password);
      setToken(res.token);
      setUser(res.user);
      localStorage.setItem('sunnah_admin_token', res.token);
      localStorage.setItem('sunnah_admin_user', JSON.stringify(res.user));
    } catch (err) {
      console.error('Admin demo login failed:', err);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('sunnah_admin_token');
    localStorage.removeItem('sunnah_admin_user');
  };

  const loadAllData = async () => {
    try {
      setLoading(true);
      const dashRes = await adminApi.getDashboard();
      const [prodRes, venRes, payRes, ordRes, setRes, custRes, auditRes] = await Promise.all([
        adminApi.getAllProducts().catch(() => ({ products: [] })),
        adminApi.getVendors().catch(() => ({ vendors: [] })),
        adminApi.getPayouts().catch(() => ({ payouts: [] })),
        adminApi.getAllOrders().catch(() => ({ orders: [] })),
        adminApi.getSettings().catch(() => ({ settings: {} })),
        adminApi.getCustomers().catch(() => ({ customers: [] })),
        adminApi.getAuditLogs().catch(() => ({ logs: [] }))
      ]);

      if (dashRes.stats) setStats(dashRes.stats);
      if (dashRes.category_stats) setCategoryStats(dashRes.category_stats);
      if (dashRes.payment_stats) setPaymentStats(dashRes.payment_stats);
      setProducts(prodRes.products || []);
      setVendors(venRes.vendors || []);
      setPayouts(payRes.payouts || []);
      setOrders(ordRes.orders || []);
      setSettings(setRes.settings || {});
      setCustomers(custRes.customers || []);
      setAuditLogs(auditRes.logs || []);
    } catch (err) {
      console.error('Admin session expired or invalid, refreshing demo session:', err);
      logout();
    } finally {
      setLoading(false);
    }
  };

  const handleBulkApprove = async () => {
    try {
      const res = await adminApi.bulkApproveProducts();
      showToast(res.message || 'সকল পণ্য সফলভাবে অনুমোদন করা হয়েছে!');
      await loadAllData();
      return res;
    } catch (err) {
      showToast(err.message || 'বাল্ক অনুমোদন ব্যর্থ হয়েছে', 'error');
      throw err;
    }
  };

  const handleCustomerStatus = async (id, status) => {
    try {
      const res = await adminApi.updateCustomerStatus(id, status);
      showToast(`গ্রাহকের স্ট্যাটাস পরিবর্তিত হয়েছে: ${status}`);
      const custRes = await adminApi.getCustomers();
      setCustomers(custRes.customers || []);
      return res;
    } catch (err) {
      showToast(err.message || 'স্ট্যাটাস আপডেট ব্যর্থ হয়েছে', 'error');
      throw err;
    }
  };

  const pendingModerationCount = products.filter(p => p.status === 'pending').length;
  const pendingPayoutsCount = payouts.filter(p => p.status === 'pending').length;

  return (
    <AdminContext.Provider value={{
      token,
      user,
      activeTab,
      setActiveTab,
      stats,
      categoryStats,
      paymentStats,
      products,
      vendors,
      payouts,
      orders,
      customers,
      auditLogs,
      settings,
      pendingModerationCount,
      pendingPayoutsCount,
      loading,
      toasts,
      showToast,
      removeToast,
      loadAllData,
      handleBulkApprove,
      handleCustomerStatus,
      logout
    }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) throw new Error('useAdmin must be used within AdminProvider');
  return context;
};
