import React, { createContext, useContext, useState, useEffect } from 'react';
import { vendorApi } from '../services/api';

const VendorContext = createContext();

export const VendorProvider = ({ children }) => {
  const [token, setToken] = useState(() => localStorage.getItem('sunnah_vendor_token') || null);
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('sunnah_vendor_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [vendor, setVendor] = useState(() => {
    try {
      const saved = localStorage.getItem('sunnah_vendor_info');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [payouts, setPayouts] = useState([]);
  const [categories, setCategories] = useState([]);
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

  // Auto-login with Sunnah Circle demo vendor if none exists
  useEffect(() => {
    localStorage.removeItem('daraz_vendor_token');
    localStorage.removeItem('daraz_vendor_user');
    localStorage.removeItem('daraz_vendor_info');
    if (!token) {
      demoLogin('madinah@sunnahcircle.com', 'vendor123');
    } else {
      loadAllData();
    }
  }, [token]);

  const demoLogin = async (email, password) => {
    try {
      setLoading(true);
      const res = await vendorApi.login(email, password);
      setToken(res.token);
      setUser(res.user);
      setVendor(res.user.vendor);
      localStorage.setItem('sunnah_vendor_token', res.token);
      localStorage.setItem('sunnah_vendor_user', JSON.stringify(res.user));
      localStorage.setItem('sunnah_vendor_info', JSON.stringify(res.user.vendor));
    } catch (err) {
      console.error('Demo login failed:', err);
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    setVendor(null);
    localStorage.removeItem('sunnah_vendor_token');
    localStorage.removeItem('sunnah_vendor_user');
    localStorage.removeItem('sunnah_vendor_info');
  };

  const loadAllData = async () => {
    try {
      setLoading(true);
      // Verify current session before loading portal resources
      await vendorApi.getProfile();
      const [dashRes, prodRes, ordRes, payRes, catRes] = await Promise.all([
        vendorApi.getDashboard().catch(() => ({})),
        vendorApi.getMyProducts().catch(() => ({ products: [] })),
        vendorApi.getMyOrders().catch(() => ({ orders: [] })),
        vendorApi.getPayouts().catch(() => ({ payouts: [] })),
        vendorApi.getCategories().catch(() => ({ categories: [] }))
      ]);

      if (dashRes.stats) setStats(dashRes.stats);
      if (dashRes.vendor) setVendor(dashRes.vendor);
      setProducts(prodRes.products || []);
      setOrders(ordRes.orders || []);
      setPayouts(payRes.payouts || []);
      setCategories(catRes.categories || []);
    } catch (err) {
      console.error('Vendor session expired or invalid, refreshing demo session:', err);
      logout();
    } finally {
      setLoading(false);
    }
  };

  return (
    <VendorContext.Provider value={{
      token,
      user,
      vendor,
      setVendor,
      activeTab,
      setActiveTab,
      stats,
      products,
      orders,
      payouts,
      categories,
      loading,
      loadAllData,
      demoLogin,
      logout,
      toasts,
      showToast,
      removeToast
    }}>
      {children}
    </VendorContext.Provider>
  );
};

export const useVendor = () => {
  const context = useContext(VendorContext);
  if (!context) throw new Error('useVendor must be used within VendorProvider');
  return context;
};
